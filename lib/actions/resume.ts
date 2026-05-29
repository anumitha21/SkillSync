'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { ResumeSnapshot } from '@/lib/types'

export async function getResumeData() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const [
    { data: profile },
    { data: education },
    { data: experience },
    { data: skills },
    { data: projects },
    { data: achievements },
    { data: certificates },
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('education').select('*').eq('user_id', user.id).order('start_year', { ascending: false }),
    supabase.from('experience').select('*').eq('user_id', user.id).order('start_date', { ascending: false }),
    supabase.from('skills').select('*').eq('user_id', user.id),
    supabase.from('projects').select('*').eq('user_id', user.id),
    supabase.from('achievements').select('*').eq('user_id', user.id),
    supabase.from('certificates').select('*').eq('user_id', user.id),
  ])

  return {
    profile,
    education: education ?? [],
    experience: experience ?? [],
    skills: skills ?? [],
    projects: projects ?? [],
    achievements: achievements ?? [],
    certificates: certificates ?? [],
  }
}

export async function saveResumeSnapshot(snapshot: ResumeSnapshot) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('resume_data')
    .upsert(
      { user_id: user.id, snapshot, last_generated: new Date().toISOString() },
      { onConflict: 'user_id' }
    )

  if (error) return { error: error.message }
  revalidatePath('/dashboard/resume')
  return { success: true }
}
