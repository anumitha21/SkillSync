'use client'

import { useState, useTransition } from 'react'
import { addEducation, deleteEducation } from '@/lib/actions/education'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DeleteButton } from '@/components/shared/delete-button'
import type { Education } from '@/lib/types'

export function EducationManager({
  initialEducation,
  onChange,
}: {
  initialEducation: Education[]
  onChange: (edu: Education[]) => void
}) {
  const [items, setItems] = useState(initialEducation)
  const [showForm, setShowForm] = useState(false)
  const [isPending, startTransition] = useTransition()

  function update(next: Education[]) {
    setItems(next)
    onChange(next)
  }

  async function handleAdd(formData: FormData) {
    startTransition(async () => {
      const result = await addEducation(formData)
      if (!result?.error) setShowForm(false)
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Education</h3>
        <Button size="sm" variant="outline" onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : '+ Add'}
        </Button>
      </div>

      {showForm && (
        <form action={handleAdd} className="grid grid-cols-2 gap-2 p-3 border rounded-md bg-muted/30">
          <Input name="institution" placeholder="Institution *" required className="col-span-2" />
          <Input name="degree" placeholder="Degree (e.g. B.Tech)" />
          <Input name="field_of_study" placeholder="Field of Study" />
          <Input name="start_year" type="number" placeholder="Start Year" />
          <Input name="end_year" type="number" placeholder="End Year" />
          <Input name="cgpa" type="number" step="0.01" placeholder="CGPA" />
          <Button type="submit" size="sm" disabled={isPending} className="col-span-2">
            {isPending ? 'Saving...' : 'Save'}
          </Button>
        </form>
      )}

      {items.map((edu) => (
        <div key={edu.id} className="flex items-start justify-between p-3 border rounded-md text-sm">
          <div>
            <p className="font-medium">{edu.institution}</p>
            <p className="text-xs text-muted-foreground">
              {edu.degree}{edu.field_of_study ? ` · ${edu.field_of_study}` : ''} · {edu.start_year}–{edu.end_year ?? 'Present'}
              {edu.cgpa ? ` · CGPA: ${edu.cgpa}` : ''}
            </p>
          </div>
          <DeleteButton
            onDelete={async () => {
              const result = await deleteEducation(edu.id)
              if (!result?.error) update(items.filter((e) => e.id !== edu.id))
              return result
            }}
          />
        </div>
      ))}
    </div>
  )
}
