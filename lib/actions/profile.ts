'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'
import type { Profile } from '@/lib/types'

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return data
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const updates = {
    full_name: formData.get('full_name') as string,
    bio: formData.get('bio') as string,
    phone: formData.get('phone') as string,
    linkedin_url: formData.get('linkedin_url') as string,
    github_url: formData.get('github_url') as string,
    college: formData.get('college') as string,
    department: formData.get('department') as string,
    graduation_year: formData.get('graduation_year')
      ? Number(formData.get('graduation_year'))
      : null,
    cgpa: formData.get('cgpa') ? Number(formData.get('cgpa')) : null,
  }

  const completeness = calculateCompleteness(updates)

  const { error } = await supabase
    .from('profiles')
    .update({ ...updates, profile_completeness: completeness })
    .eq('id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/profile')
  return { success: true }
}

export async function uploadAvatar(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const file = formData.get('avatar') as File
  if (!file || file.size === 0) return { error: 'No file provided' }

  const ext = file.name.split('.').pop()
  const path = `${user.id}/avatar.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(path, file, { upsert: true })

  if (uploadError) return { error: uploadError.message }

  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(path)

  const { error } = await supabase
    .from('profiles')
    .update({ avatar_url: publicUrl })
    .eq('id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/dashboard')
  revalidatePath('/dashboard/profile')
  return { success: true, url: publicUrl }
}

function calculateCompleteness(profile: Partial<Profile>): number {
  const fields: (keyof Partial<Profile>)[] = [
    'full_name', 'bio', 'phone', 'linkedin_url',
    'github_url', 'college', 'department', 'graduation_year', 'cgpa',
  ]
  const filled = fields.filter((f) => !!profile[f]).length
  return Math.round((filled / fields.length) * 100)
}
