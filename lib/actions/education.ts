'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getEducation() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('education')
    .select('*')
    .eq('user_id', user.id)
    .order('start_year', { ascending: false })

  return data ?? []
}

export async function addEducation(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase.from('education').insert({
    user_id: user.id,
    institution: formData.get('institution') as string,
    degree: (formData.get('degree') as string) || null,
    field_of_study: (formData.get('field_of_study') as string) || null,
    start_year: formData.get('start_year') ? Number(formData.get('start_year')) : null,
    end_year: formData.get('end_year') ? Number(formData.get('end_year')) : null,
    cgpa: formData.get('cgpa') ? Number(formData.get('cgpa')) : null,
  })

  if (error) return { error: error.message }
  revalidatePath('/dashboard/resume')
  return { success: true }
}

export async function deleteEducation(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('education')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/dashboard/resume')
  return { success: true }
}
