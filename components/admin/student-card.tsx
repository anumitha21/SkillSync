'use client'

import { useTransition } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { toggleVerified } from '@/lib/actions/admin'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink } from 'lucide-react'

interface StudentCardProps {
  student: {
    id: string
    username: string
    full_name: string | null
    email: string
    avatar_url: string | null
    college: string | null
    department: string | null
    cgpa: number | null
    profile_completeness: number
    is_verified: boolean
    skills: { name: string }[]
    achievements: { type: string }[]
  }
}

export function StudentCard({ student }: StudentCardProps) {
  const [isPending, startTransition] = useTransition()
  const hackathonCount = student.achievements?.filter((a) => a.type === 'hackathon').length ?? 0

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg bg-card hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="h-10 w-10 rounded-full bg-muted overflow-hidden flex items-center justify-center shrink-0">
          {student.avatar_url ? (
            <Image src={student.avatar_url} alt={student.username} width={40} height={40} className="object-cover" />
          ) : (
            <span className="text-sm font-semibold text-muted-foreground">
              {student.full_name?.[0]?.toUpperCase() ?? student.username[0].toUpperCase()}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold">{student.full_name ?? student.username}</p>
            {student.is_verified && <Badge variant="success">✓ Verified</Badge>}
          </div>
          <p className="text-xs text-muted-foreground">@{student.username} · {student.email}</p>
          <p className="text-xs text-muted-foreground">
            {student.college ?? 'No college'} · {student.department ?? 'No dept'}
          </p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {student.cgpa && <span>CGPA: <strong>{student.cgpa}</strong></span>}
            <span>Hackathons: <strong>{hackathonCount}</strong></span>
            <span>Skills: <strong>{student.skills?.length ?? 0}</strong></span>
            <span>Profile: <strong>{student.profile_completeness}%</strong></span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href={`/${student.username}`}
          target="_blank"
          className="text-muted-foreground hover:text-foreground"
        >
          <ExternalLink className="h-4 w-4" />
        </Link>
        <Button
          size="sm"
          variant={student.is_verified ? 'outline' : 'default'}
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await toggleVerified(student.id, student.is_verified)
            })
          }
        >
          {isPending ? '...' : student.is_verified ? 'Unverify' : 'Verify'}
        </Button>
      </div>
    </div>
  )
}
