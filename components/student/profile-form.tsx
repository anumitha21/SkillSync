'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import { updateProfile, uploadAvatar } from '@/lib/actions/profile'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Profile } from '@/lib/types'

export function ProfileForm({ profile }: { profile: Profile }) {
  const [isPending, startTransition] = useTransition()
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(profile.avatar_url)

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await updateProfile(formData)
      setMessage(
        result?.error
          ? { type: 'error', text: result.error }
          : { type: 'success', text: 'Profile updated successfully!' }
      )
    })
  }

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setAvatarPreview(URL.createObjectURL(file))
    const fd = new FormData()
    fd.append('avatar', file)
    startTransition(async () => {
      const result = await uploadAvatar(fd)
      if (result?.error) setMessage({ type: 'error', text: result.error })
    })
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      {/* Avatar */}
      <Card>
        <CardHeader><CardTitle className="text-base">Profile Photo</CardTitle></CardHeader>
        <CardContent className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-muted overflow-hidden flex items-center justify-center border">
            {avatarPreview ? (
              <Image src={avatarPreview} alt="Avatar" width={80} height={80} className="object-cover" />
            ) : (
              <span className="text-2xl text-muted-foreground">
                {profile.full_name?.[0]?.toUpperCase() ?? '?'}
              </span>
            )}
          </div>
          <div>
            <label htmlFor="avatar-upload" className="cursor-pointer text-sm text-primary font-medium hover:underline">
              Change photo
            </label>
            <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            <p className="text-xs text-muted-foreground mt-1">JPG, PNG up to 2MB</p>
          </div>
        </CardContent>
      </Card>

      {/* Basic Info */}
      <Card>
        <CardHeader><CardTitle className="text-base">Basic Information</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Full Name</label>
            <Input name="full_name" defaultValue={profile.full_name ?? ''} placeholder="John Doe" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Phone</label>
            <Input name="phone" defaultValue={profile.phone ?? ''} placeholder="+91 9876543210" />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className="text-sm font-medium">Bio</label>
            <Textarea name="bio" defaultValue={profile.bio ?? ''} placeholder="Tell recruiters about yourself..." rows={3} />
          </div>
        </CardContent>
      </Card>

      {/* Academic Info */}
      <Card>
        <CardHeader><CardTitle className="text-base">Academic Information</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">College / University</label>
            <Input name="college" defaultValue={profile.college ?? ''} placeholder="MIT" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Department</label>
            <Input name="department" defaultValue={profile.department ?? ''} placeholder="Computer Science" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Graduation Year</label>
            <Input name="graduation_year" type="number" defaultValue={profile.graduation_year ?? ''} placeholder="2025" min={2000} max={2035} />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">CGPA</label>
            <Input name="cgpa" type="number" step="0.01" defaultValue={profile.cgpa ?? ''} placeholder="8.5" min={0} max={10} />
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card>
        <CardHeader><CardTitle className="text-base">Social Links</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">LinkedIn URL</label>
            <Input name="linkedin_url" defaultValue={profile.linkedin_url ?? ''} placeholder="https://linkedin.com/in/username" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">GitHub URL</label>
            <Input name="github_url" defaultValue={profile.github_url ?? ''} placeholder="https://github.com/username" />
          </div>
        </CardContent>
      </Card>

      {message && (
        <p className={`text-sm font-medium ${message.type === 'success' ? 'text-green-600' : 'text-destructive'}`}>
          {message.text}
        </p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save Changes'}
      </Button>
    </form>
  )
}
