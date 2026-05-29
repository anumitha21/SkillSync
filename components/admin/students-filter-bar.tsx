'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'

export function StudentsFilterBar() {
  const router = useRouter()
  const params = useSearchParams()
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const search = fd.get('search') as string
    const skill = fd.get('skill') as string
    const minCgpa = fd.get('minCgpa') as string
    const minHackathons = fd.get('minHackathons') as string

    const query = new URLSearchParams()
    if (search) query.set('search', search)
    if (skill) query.set('skill', skill)
    if (minCgpa) query.set('minCgpa', minCgpa)
    if (minHackathons) query.set('minHackathons', minHackathons)

    startTransition(() => {
      router.push(`/admin/students?${query.toString()}`)
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-3">
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          name="search"
          placeholder="Search by name, username, email..."
          defaultValue={params.get('search') ?? ''}
          className="pl-9"
        />
      </div>
      <Input
        name="skill"
        placeholder="Filter by skill"
        defaultValue={params.get('skill') ?? ''}
        className="w-40"
      />
      <Input
        name="minCgpa"
        type="number"
        step="0.1"
        min="0"
        max="10"
        placeholder="Min CGPA"
        defaultValue={params.get('minCgpa') ?? ''}
        className="w-32"
      />
      <Input
        name="minHackathons"
        type="number"
        min="0"
        placeholder="Min Hackathons"
        defaultValue={params.get('minHackathons') ?? ''}
        className="w-36"
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Filtering...' : 'Apply Filters'}
      </Button>
    </form>
  )
}
