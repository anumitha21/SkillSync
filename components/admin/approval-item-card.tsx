'use client'

import { useState, useTransition } from 'react'
import { approveItem, rejectItem } from '@/lib/actions/admin'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, X, ExternalLink } from 'lucide-react'

type Table = 'projects' | 'certificates' | 'achievements'

interface ApprovalItemProps {
  table: Table
  item: {
    id: string
    title: string
    description?: string | null
    github_url?: string | null
    live_url?: string | null
    credential_url?: string | null
    file_url?: string | null
    proof_url?: string | null
    type?: string
    issuer?: string | null
    tech_stack?: string[]
    profiles: { full_name: string | null; username: string } | null
  }
  onRemove: (id: string) => void
}

const TABLE_LABELS: Record<Table, string> = {
  projects: 'Project',
  certificates: 'Certificate',
  achievements: 'Achievement',
}

export function ApprovalItemCard({ table, item, onRemove }: ApprovalItemProps) {
  const [isPending, startTransition] = useTransition()

  const links = [
    item.github_url,
    item.live_url,
    item.credential_url,
    item.file_url,
    item.proof_url,
  ].filter(Boolean)

  function handleApprove() {
    startTransition(async () => {
      await approveItem(table, item.id)
      onRemove(item.id)
    })
  }

  function handleReject() {
    startTransition(async () => {
      await rejectItem(table, item.id)
      onRemove(item.id)
    })
  }

  return (
    <div className="flex items-start justify-between p-4 border rounded-lg bg-card gap-4">
      <div className="space-y-1.5 flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline">{TABLE_LABELS[table]}</Badge>
          {item.type && <Badge variant="default">{item.type}</Badge>}
          <span className="text-sm font-semibold truncate">{item.title}</span>
        </div>

        <p className="text-xs text-muted-foreground">
          by{' '}
          <span className="font-medium">
            {item.profiles?.full_name ?? item.profiles?.username ?? 'Unknown'}
          </span>
          {item.profiles?.username && ` (@${item.profiles.username})`}
        </p>

        {item.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
        )}

        {item.issuer && (
          <p className="text-xs text-muted-foreground">Issuer: {item.issuer}</p>
        )}

        {item.tech_stack && item.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tech_stack.map((t) => (
              <span key={t} className="text-xs bg-muted px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        )}

        {links.length > 0 && (
          <div className="flex gap-3">
            {links.map((url) => (
              <a
                key={url}
                href={url!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                <ExternalLink className="h-3 w-3" /> View
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-2 shrink-0">
        <Button size="sm" disabled={isPending} onClick={handleApprove}
          className="bg-green-600 hover:bg-green-700 text-white">
          <Check className="h-4 w-4" />
        </Button>
        <Button size="sm" variant="destructive" disabled={isPending} onClick={handleReject}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
