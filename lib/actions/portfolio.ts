'use server'

import { createClient } from '@/lib/supabase/server'

export async function getPublicPortfolio(username: string) {
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username)
    .eq('role', 'student')
    .single()

  if (!profile) return null

  const [
    { data: skills },
    { data: projects },
    { data: certificates },
    { data: achievements },
    { data: education },
    { data: experience },
  ] = await Promise.all([
    supabase.from('skills').select('*').eq('user_id', profile.id),
    supabase.from('projects').select('*').eq('user_id', profile.id).eq('is_approved', true),
    supabase.from('certificates').select('*').eq('user_id', profile.id).eq('is_approved', true),
    supabase.from('achievements').select('*').eq('user_id', profile.id).eq('is_approved', true),
    supabase.from('education').select('*').eq('user_id', profile.id).order('start_year', { ascending: false }),
    supabase.from('experience').select('*').eq('user_id', profile.id).order('start_date', { ascending: false }),
  ])

  return {
    profile,
    skills: skills ?? [],
    projects: projects ?? [],
    certificates: certificates ?? [],
    achievements: achievements ?? [],
    education: education ?? [],
    experience: experience ?? [],
  }
}
