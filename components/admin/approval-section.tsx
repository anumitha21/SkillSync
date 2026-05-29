'use client'

import { useState } from 'react'
import { ApprovalItemCard } from './approval-item-card'

type Table = 'projects' | 'certificates' | 'achievements'

interface Props {
  table: Table
  label: string
  initialItems: any[]
}

export function ApprovalSection({ table, label, initialItems }: Props) {
  const [items, setItems] = useState(initialItems)

  function handleRemove(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  if (items.length === 0) return null

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        {label} ({items.length})
      </h2>
      {items.map((item) => (
        <ApprovalItemCard
          key={item.id}
          table={table}
          item={item}
          onRemove={handleRemove}
        />
      ))}
    </div>
  )
}
