'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

// ── Guard: ensure caller is admin ──────────────────────────────────────────
async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') throw new Error('Forbidden')
  return supabase
}

// ── Students ───────────────────────────────────────────────────────────────
export async function getAllStudents(filters?: {
  search?: string
  skill?: string
  minCgpa?: number
  minHackathons?: number
}) {
  await requireAdmin()
  const admin = createAdminClient()

  let query = admin
    .from('profiles')
    .select(`
      id, username, full_name, email, avatar_url,
      college, department, cgpa, graduation_year,
      profile_completeness, is_verified, created_at,
      skills(name, category),
      achievements(type)
    `)
    .eq('role', 'student')
    .order('profile_completeness', { ascending: false })

  if (filters?.search) {
    query = query.or(
      `full_name.ilike.%${filters.search}%,username.ilike.%${filters.search}%,email.ilike.%${filters.search}%`
    )
  }

  if (filters?.minCgpa) {
    query = query.gte('cgpa', filters.minCgpa)
  }

  const { data, error } = await query
  if (error) return { error: error.message, data: [] }

  let students = data ?? []

  // Filter by skill name (post-query since it's a join)
  if (filters?.skill) {
    const skillLower = filters.skill.toLowerCase()
    students = students.filter((s: any) =>
      s.skills?.some((sk: any) => sk.name.toLowerCase().includes(skillLower))
    )
  }

  // Filter by hackathon count
  if (filters?.minHackathons) {
    students = students.filter((s: any) => {
      const count = s.achievements?.filter((a: any) => a.type === 'hackathon').length ?? 0
      return count >= (filters.minHackathons ?? 0)
    })
  }

  return { data: students, error: null }
}

export async function getStudentDetail(studentId: string) {
  await requireAdmin()
  const admin = createAdminClient()

  const [
    { data: profile },
    { data: skills },
    { data: projects },
    { data: certificates },
    { data: achievements },
  ] = await Promise.all([
    admin.from('profiles').select('*').eq('id', studentId).single(),
    admin.from('skills').select('*').eq('user_id', studentId),
    admin.from('projects').select('*').eq('user_id', studentId),
    admin.from('certificates').select('*').eq('user_id', studentId),
    admin.from('achievements').select('*').eq('user_id', studentId),
  ])

  return { profile, skills, projects, certificates, achievements }
}

// ── Approvals ──────────────────────────────────────────────────────────────
export async function getPendingApprovals() {
  await requireAdmin()
  const admin = createAdminClient()

  const [
    { data: projects },
    { data: certificates },
    { data: achievements },
  ] = await Promise.all([
    admin
      .from('projects')
      .select('*, profiles(full_name, username, avatar_url)')
      .eq('is_approved', false)
      .order('created_at', { ascending: true }),
    admin
      .from('certificates')
      .select('*, profiles(full_name, username, avatar_url)')
      .eq('is_approved', false)
      .order('created_at', { ascending: true }),
    admin
      .from('achievements')
      .select('*, profiles(full_name, username, avatar_url)')
      .eq('is_approved', false)
      .order('created_at', { ascending: true }),
  ])

  return {
    projects: projects ?? [],
    certificates: certificates ?? [],
    achievements: achievements ?? [],
  }
}

export async function approveItem(
  table: 'projects' | 'certificates' | 'achievements',
  id: string
) {
  await requireAdmin()
  const admin = createAdminClient()

  const { error } = await admin
    .from(table)
    .update({ is_approved: true })
    .eq('id', id)

  if (error) return { error: error.message }
  revalidatePath('/admin/approvals')
  return { success: true }
}

export async function rejectItem(
  table: 'projects' | 'certificates' | 'achievements',
  id: string
) {
  await requireAdmin()
  const admin = createAdminClient()

  const { error } = await admin.from(table).delete().eq('id', id)

  if (error) return { error: error.message }
  revalidatePath('/admin/approvals')
  return { success: true }
}

export async function toggleVerified(studentId: string, current: boolean) {
  await requireAdmin()
  const admin = createAdminClient()

  const { error } = await admin
    .from('profiles')
    .update({ is_verified: !current })
    .eq('id', studentId)

  if (error) return { error: error.message }
  revalidatePath('/admin/students')
  return { success: true }
}

// ── Analytics ──────────────────────────────────────────────────────────────
export async function getAnalytics() {
  await requireAdmin()
  const admin = createAdminClient()

  const [
    { count: totalStudents },
    { count: verifiedStudents },
    { count: pendingProjects },
    { count: pendingCerts },
    { count: pendingAchievements },
    { data: topStudents },
  ] = await Promise.all([
    admin.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student'),
    admin.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student').eq('is_verified', true),
    admin.from('projects').select('*', { count: 'exact', head: true }).eq('is_approved', false),
    admin.from('certificates').select('*', { count: 'exact', head: true }).eq('is_approved', false),
    admin.from('achievements').select('*', { count: 'exact', head: true }).eq('is_approved', false),
    admin
      .from('profiles')
      .select('id, username, full_name, cgpa, profile_completeness, is_verified')
      .eq('role', 'student')
      .order('profile_completeness', { ascending: false })
      .limit(5),
  ])

  return {
    totalStudents: totalStudents ?? 0,
    verifiedStudents: verifiedStudents ?? 0,
    pendingApprovals: (pendingProjects ?? 0) + (pendingCerts ?? 0) + (pendingAchievements ?? 0),
    topStudents: topStudents ?? [],
  }
}
