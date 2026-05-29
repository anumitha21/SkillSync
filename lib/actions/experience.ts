'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getExperience() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('experience')
    .select('*')
    .eq('user_id', user.id)
    .order('start_date', { ascending: false })

  return data ?? []
}

export async function addExperience(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const is_current = formData.get('is_current') === 'on'

  const { error } = await supabase.from('experience').insert({
    user_id: user.id,
    company: formData.get('company') as string,
    role: formData.get('role') as string,
    description: (formData.get('description') as string) || null,
    start_date: (formData.get('start_date') as string) || null,
    end_date: is_current ? null : (formData.get('end_date') as string) || null,
    is_current,
  })

  if (error) return { error: error.message }
  revalidatePath('/dashboard/resume')
  return { success: true }
}

export async function deleteExperience(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('experience')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/dashboard/resume')
  return { success: true }
}
