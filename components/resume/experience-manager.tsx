'use client'

import { useState, useTransition } from 'react'
import { addExperience, deleteExperience } from '@/lib/actions/experience'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { DeleteButton } from '@/components/shared/delete-button'
import type { Experience } from '@/lib/types'

export function ExperienceManager({
  initialExperience,
  onChange,
}: {
  initialExperience: Experience[]
  onChange: (exp: Experience[]) => void
}) {
  const [items, setItems] = useState(initialExperience)
  const [showForm, setShowForm] = useState(false)
  const [isCurrent, setIsCurrent] = useState(false)
  const [isPending, startTransition] = useTransition()

  function update(next: Experience[]) {
    setItems(next)
    onChange(next)
  }

  async function handleAdd(formData: FormData) {
    startTransition(async () => {
      const result = await addExperience(formData)
      if (!result?.error) {
        setShowForm(false)
        setIsCurrent(false)
      }
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Experience</h3>
        <Button size="sm" variant="outline" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : '+ Add'}
        </Button>
      </div>

      {showForm && (
        <form action={handleAdd} className="grid grid-cols-2 gap-2 p-3 border rounded-md bg-muted/30">
          <Input name="company" placeholder="Company *" required />
          <Input name="role" placeholder="Role / Title *" required />
          <Input name="start_date" type="date" />
          {!isCurrent && <Input name="end_date" type="date" />}
          <label className="col-span-2 flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              name="is_current"
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
            />
            Currently working here
          </label>
          <Textarea
            name="description"
            placeholder="Responsibilities (one per line)"
            rows={3}
            className="col-span-2"
          />
          <Button type="submit" size="sm" disabled={isPending} className="col-span-2">
            {isPending ? 'Saving...' : 'Save'}
          </Button>
        </form>
      )}

      {items.map((exp) => (
        <div key={exp.id} className="flex items-start justify-between p-3 border rounded-md text-sm">
          <div>
            <p className="font-medium">{exp.company}</p>
            <p className="text-xs text-muted-foreground">
              {exp.role} ·{' '}
              {exp.start_date ? new Date(exp.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : ''}
              {' – '}
              {exp.is_current ? 'Present' : exp.end_date ? new Date(exp.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : ''}
            </p>
          </div>
          <DeleteButton
            onDelete={async () => {
              const result = await deleteExperience(exp.id)
              if (!result?.error) update(items.filter((e) => e.id !== exp.id))
              return result
            }}
          />
        </div>
      ))}
    </div>
  )
}
