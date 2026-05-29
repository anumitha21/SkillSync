'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import { addProject, deleteProject } from '@/lib/actions/projects'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ApprovalBadge } from '@/components/shared/approval-badge'
import { DeleteButton } from '@/components/shared/delete-button'
import { Github, ExternalLink } from 'lucide-react'
import type { Project } from '@/lib/types'

export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects)
  const [showForm, setShowForm] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  async function handleAdd(formData: FormData) {
    startTransition(async () => {
      const result = await addProject(formData)
      if (result?.error) {
        setError(result.error)
      } else {
        setError(null)
        setShowForm(false)
      }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? 'outline' : 'default'}>
          {showForm ? 'Cancel' : '+ Add Project'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader><CardTitle className="text-base">New Project</CardTitle></CardHeader>
          <CardContent>
            <form action={handleAdd} className="space-y-4">
              <Input name="title" placeholder="Project title" required />
              <Textarea name="description" placeholder="What does this project do?" rows={3} />
              <Input name="tech_stack" placeholder="Tech stack (comma separated: React, Node, MongoDB)" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input name="github_url" placeholder="GitHub URL" />
                <Input name="live_url" placeholder="Live demo URL" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Thumbnail (optional)</label>
                <input
                  name="thumbnail"
                  type="file"
                  accept="image/*"
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border file:text-sm file:font-medium file:bg-background hover:file:bg-accent cursor-pointer"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving...' : 'Save Project'}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {projects.length === 0 ? (
        <p className="text-sm text-muted-foreground">No projects added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              {project.thumbnail_url && (
                <div className="relative h-40 w-full bg-muted">
                  <Image src={project.thumbnail_url} alt={project.title} fill className="object-cover" />
                </div>
              )}
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{project.title}</h3>
                  <div className="flex items-center gap-1 shrink-0">
                    <ApprovalBadge isApproved={project.is_approved} />
                    <DeleteButton
                      onDelete={async () => {
                        const result = await deleteProject(project.id)
                        if (!result?.error) setProjects((p) => p.filter((x) => x.id !== project.id))
                        return result
                      }}
                    />
                  </div>
                </div>

                {project.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                )}

                {project.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {project.tech_stack.map((t) => (
                      <span key={t} className="text-xs bg-muted px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                )}

                <div className="flex gap-3">
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                      <Github className="h-3 w-3" /> GitHub
                    </a>
                  )}
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                      <ExternalLink className="h-3 w-3" /> Live Demo
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
