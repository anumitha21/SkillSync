'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getProjects() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return data ?? []
}

export async function addProject(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const techRaw = formData.get('tech_stack') as string
  const tech_stack = techRaw
    ? techRaw.split(',').map((t) => t.trim()).filter(Boolean)
    : []

  let thumbnail_url: string | null = null
  const thumbnail = formData.get('thumbnail') as File
  if (thumbnail && thumbnail.size > 0) {
    const ext = thumbnail.name.split('.').pop()
    const path = `${user.id}/${Date.now()}.${ext}`
    const { error: uploadError } = await supabase.storage
      .from('project-thumbnails')
      .upload(path, thumbnail, { upsert: true })

    if (!uploadError) {
      const { data: { publicUrl } } = supabase.storage
        .from('project-thumbnails')
        .getPublicUrl(path)
      thumbnail_url = publicUrl
    }
  }

  const { error } = await supabase.from('projects').insert({
    user_id: user.id,
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    tech_stack,
    github_url: (formData.get('github_url') as string) || null,
    live_url: (formData.get('live_url') as string) || null,
    thumbnail_url,
  })

  if (error) return { error: error.message }
  revalidatePath('/dashboard/projects')
  return { success: true }
}

export async function deleteProject(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/dashboard/projects')
  return { success: true }
}
