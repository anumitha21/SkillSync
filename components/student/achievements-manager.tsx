'use client'

import { useState, useTransition } from 'react'
import { addAchievement, deleteAchievement } from '@/lib/actions/achievements'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ApprovalBadge } from '@/components/shared/approval-badge'
import { DeleteButton } from '@/components/shared/delete-button'
import { Trophy, ExternalLink } from 'lucide-react'
import type { Achievement } from '@/lib/types'

const TYPE_COLORS = {
  hackathon: 'default' as const,
  award: 'success' as const,
  publication: 'warning' as const,
  other: 'outline' as const,
}

export function AchievementsManager({ initialAchievements }: { initialAchievements: Achievement[] }) {
  const [achievements, setAchievements] = useState(initialAchievements)
  const [showForm, setShowForm] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  async function handleAdd(formData: FormData) {
    startTransition(async () => {
      const result = await addAchievement(formData)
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
          {showForm ? 'Cancel' : '+ Add Achievement'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader><CardTitle className="text-base">New Achievement</CardTitle></CardHeader>
          <CardContent>
            <form action={handleAdd} className="space-y-4">
              <Input name="title" placeholder="Achievement title (e.g. 1st Place - HackFest 2024)" required />
              <Textarea name="description" placeholder="Brief description..." rows={2} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select name="type" defaultValue="hackathon">
                  <option value="hackathon">Hackathon</option>
                  <option value="award">Award</option>
                  <option value="publication">Publication</option>
                  <option value="other">Other</option>
                </Select>
                <Input name="date" type="date" />
              </div>
              <Input name="proof_url" placeholder="Proof URL (certificate, article, etc.)" />
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving...' : 'Save Achievement'}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {achievements.length === 0 ? (
        <p className="text-sm text-muted-foreground">No achievements added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <Card key={achievement.id}>
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary shrink-0" />
                    <h3 className="font-semibold">{achievement.title}</h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <ApprovalBadge isApproved={achievement.is_approved} />
                    <DeleteButton
                      onDelete={async () => {
                        const result = await deleteAchievement(achievement.id)
                        if (!result?.error) setAchievements((a) => a.filter((x) => x.id !== achievement.id))
                        return result
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={TYPE_COLORS[achievement.type]}>
                    {achievement.type.charAt(0).toUpperCase() + achievement.type.slice(1)}
                  </Badge>
                  {achievement.date && (
                    <span className="text-xs text-muted-foreground">
                      {new Date(achievement.date).toLocaleDateString()}
                    </span>
                  )}
                </div>

                {achievement.description && (
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                )}

                {achievement.proof_url && (
                  <a href={achievement.proof_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-3 w-3" /> View Proof
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
