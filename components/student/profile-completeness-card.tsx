import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Props {
  completeness: number
  isVerified: boolean
}

const sections = [
  { label: 'Profile Info', href: '/dashboard/profile' },
  { label: 'Skills', href: '/dashboard/skills' },
  { label: 'Projects', href: '/dashboard/projects' },
  { label: 'Certificates', href: '/dashboard/certificates' },
  { label: 'Achievements', href: '/dashboard/achievements' },
]

export function ProfileCompletenessCard({ completeness, isVerified }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Profile Completeness
          {isVerified && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-semibold">
              ✓ Verified
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{completeness}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${completeness}%` }}
            />
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Complete your profile
          </p>
          {sections.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between text-sm py-1 hover:text-primary transition-colors"
            >
              <span>{label}</span>
              <span className="text-muted-foreground">→</span>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
