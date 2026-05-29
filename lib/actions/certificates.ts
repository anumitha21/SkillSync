'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function getCertificates() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data } = await supabase
    .from('certificates')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return data ?? []
}

export async function addCertificate(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  let file_url: string | null = null
  const file = formData.get('file') as File
  if (file && file.size > 0) {
    const ext = file.name.split('.').pop()
    const path = `${user.id}/${Date.now()}.${ext}`
    const { error: uploadError } = await supabase.storage
      .from('certificates')
      .upload(path, file, { upsert: true })

    if (!uploadError) {
      const { data: { publicUrl } } = supabase.storage
        .from('certificates')
        .getPublicUrl(path)
      file_url = publicUrl
    }
  }

  const { error } = await supabase.from('certificates').insert({
    user_id: user.id,
    title: formData.get('title') as string,
    issuer: (formData.get('issuer') as string) || null,
    issue_date: (formData.get('issue_date') as string) || null,
    expiry_date: (formData.get('expiry_date') as string) || null,
    credential_url: (formData.get('credential_url') as string) || null,
    file_url,
  })

  if (error) return { error: error.message }
  revalidatePath('/dashboard/certificates')
  return { success: true }
}

export async function deleteCertificate(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('certificates')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }
  revalidatePath('/dashboard/certificates')
  return { success: true }
}
