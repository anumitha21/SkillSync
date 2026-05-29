import { Badge } from '@/components/ui/badge'

export function ApprovalBadge({ isApproved }: { isApproved: boolean }) {
  return isApproved ? (
    <Badge variant="success">✓ Verified</Badge>
  ) : (
    <Badge variant="warning">Pending Review</Badge>
  )
}
