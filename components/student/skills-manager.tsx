'use client'

import { useState, useTransition } from 'react'
import { addSkill, deleteSkill } from '@/lib/actions/skills'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DeleteButton } from '@/components/shared/delete-button'
import type { Skill } from '@/lib/types'

const CATEGORIES = ['Frontend', 'Backend', 'Mobile', 'DevOps', 'ML/AI', 'Database', 'Design', 'Other']
const PROFICIENCY_COLORS = {
  beginner: 'outline' as const,
  intermediate: 'warning' as const,
  advanced: 'success' as const,
}

export function SkillsManager({ initialSkills }: { initialSkills: Skill[] }) {
  const [skills, setSkills] = useState(initialSkills)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  async function handleAdd(formData: FormData) {
    startTransition(async () => {
      const result = await addSkill(formData)
      if (result?.error) {
        setError(result.error)
      } else {
        setError(null)
        // Re-fetch is handled by revalidatePath — page will refresh
      }
    })
  }

  return (
    <div className="space-y-6">
      {/* Add form */}
      <Card>
        <CardContent className="pt-6">
          <form action={handleAdd} className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <Input name="name" placeholder="Skill name (e.g. React)" required />
            <Select name="category" defaultValue="Frontend">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Select>
            <Select name="proficiency" defaultValue="beginner">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </Select>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Adding...' : '+ Add Skill'}
            </Button>
          </form>
          {error && <p className="text-sm text-destructive mt-2">{error}</p>}
        </CardContent>
      </Card>

      {/* Skills list grouped by category */}
      {skills.length === 0 ? (
        <p className="text-sm text-muted-foreground">No skills added yet.</p>
      ) : (
        <div className="space-y-4">
          {CATEGORIES.filter((cat) => skills.some((s) => s.category === cat)).map((cat) => (
            <div key={cat}>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">{cat}</p>
              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === cat)
                  .map((skill) => (
                    <div key={skill.id} className="flex items-center gap-1 border rounded-full px-3 py-1 bg-card">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <Badge variant={PROFICIENCY_COLORS[skill.proficiency]} className="text-xs">
                        {skill.proficiency}
                      </Badge>
                      <DeleteButton
                        onDelete={async () => {
                          const result = await deleteSkill(skill.id)
                          if (!result?.error) {
                            setSkills((prev) => prev.filter((s) => s.id !== skill.id))
                          }
                          return result
                        }}
                      />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
