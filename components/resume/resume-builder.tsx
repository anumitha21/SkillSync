'use client'

import { useState, useTransition } from 'react'
import { saveResumeSnapshot } from '@/lib/actions/resume'
import { exportResumePDF } from '@/lib/utils/pdf'
import { ResumePreview } from './resume-preview'
import { EducationManager } from './education-manager'
import { ExperienceManager } from './experience-manager'
import { Button } from '@/components/ui/button'
import { Download, Save } from 'lucide-react'
import type { Profile, Education, Experience, Skill, Project, Achievement, Certificate } from '@/lib/types'

interface Props {
  profile: Profile
  education: Education[]
  experience: Experience[]
  skills: Skill[]
  projects: Project[]
  achievements: Achievement[]
  certificates: Certificate[]
}

export function ResumeBuilder(props: Props) {
  const [education, setEducation] = useState(props.education)
  const [experience, setExperience] = useState(props.experience)
  const [isSaving, startSave] = useTransition()
  const [isExporting, setIsExporting] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSave() {
    startSave(async () => {
      const snapshot = {
        profile: {
          full_name: props.profile.full_name,
          email: props.profile.email,
          phone: props.profile.phone,
          linkedin_url: props.profile.linkedin_url,
          github_url: props.profile.github_url,
        },
        education,
        experience,
        skills: props.skills,
        projects: props.projects,
        achievements: props.achievements,
        certificates: props.certificates,
      }
      const result = await saveResumeSnapshot(snapshot as any)
      setMessage(result?.error ? result.error : 'Resume saved!')
      setTimeout(() => setMessage(null), 3000)
    })
  }

  async function handleExport() {
    setIsExporting(true)
    try {
      const name = props.profile.full_name?.replace(/\s+/g, '_') ?? 'resume'
      await exportResumePDF(`${name}_resume.pdf`)
    } catch (e) {
      setMessage('Export failed. Try again.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="flex gap-6 items-start">
      {/* ── LEFT: Data Panel ── */}
      <div className="w-80 shrink-0 space-y-6">
        <div className="rounded-lg border bg-card p-4 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Auto-filled from profile</p>
          <p className="text-sm font-medium">{props.profile.full_name}</p>
          <p className="text-xs text-muted-foreground">{props.profile.email}</p>
          {props.profile.phone && <p className="text-xs text-muted-foreground">{props.profile.phone}</p>}
          {props.profile.linkedin_url && <p className="text-xs text-muted-foreground truncate">{props.profile.linkedin_url}</p>}
          {props.profile.github_url && <p className="text-xs text-muted-foreground truncate">{props.profile.github_url}</p>}
          <p className="text-xs text-primary mt-1">
            <a href="/dashboard/profile" className="hover:underline">Edit in Profile →</a>
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <EducationManager initialEducation={education} onChange={setEducation} />
        </div>

        <div className="rounded-lg border bg-card p-4">
          <ExperienceManager initialExperience={experience} onChange={setExperience} />
        </div>

        <div className="rounded-lg border bg-card p-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Skills</p>
          <p className="text-xs text-muted-foreground">
            {props.skills.length} skills added.{' '}
            <a href="/dashboard/skills" className="text-primary hover:underline">Manage →</a>
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Projects</p>
          <p className="text-xs text-muted-foreground">
            {props.projects.length} projects added.{' '}
            <a href="/dashboard/projects" className="text-primary hover:underline">Manage →</a>
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Achievements & Certs</p>
          <p className="text-xs text-muted-foreground">
            {props.achievements.length} achievements · {props.certificates.length} certificates
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <Button onClick={handleSave} disabled={isSaving} variant="outline">
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save Snapshot'}
          </Button>
          <Button onClick={handleExport} disabled={isExporting}>
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </Button>
          {message && (
            <p className="text-xs text-center text-muted-foreground">{message}</p>
          )}
        </div>
      </div>

      {/* ── RIGHT: Live Preview ── */}
      <div className="flex-1 overflow-auto">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Live Preview — A4 format</p>
        </div>
        <div className="border rounded-lg overflow-hidden shadow-sm" style={{ transform: 'scale(0.85)', transformOrigin: 'top left', width: '117%' }}>
          <ResumePreview
            profile={props.profile}
            education={education}
            experience={experience}
            skills={props.skills}
            projects={props.projects}
            achievements={props.achievements}
            certificates={props.certificates}
          />
        </div>
      </div>
    </div>
  )
}
