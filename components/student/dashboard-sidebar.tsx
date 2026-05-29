'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import {
  LayoutDashboard, User, Trophy, Award,
  FolderGit2, Zap, FileText, Globe, ShieldCheck,
} from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/skills', label: 'Skills', icon: Zap },
  { href: '/dashboard/projects', label: 'Projects', icon: FolderGit2 },
  { href: '/dashboard/certificates', label: 'Certificates', icon: Award },
  { href: '/dashboard/achievements', label: 'Achievements', icon: Trophy },
  { href: '/dashboard/resume', label: 'Resume', icon: FileText },
  { href: '/dashboard/portfolio', label: 'Portfolio', icon: Globe },
]

export function DashboardSidebar({ username }: { username: string }) {
  const pathname = usePathname()

  return (
    <aside className="w-64 min-h-screen bg-slate-900 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Zap className="h-4 w-4 text-white" />
          </div>
          <span className="text-white font-bold">SkillShowcase</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">
            {username[0].toUpperCase()}
          </div>
          <div>
            <p className="text-xs text-white font-medium">@{username}</p>
            <p className="text-xs text-white/40">Student</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
              pathname === href
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'text-white/50 hover:text-white hover:bg-white/5'
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Switch */}
      <div className="p-3 border-t border-white/10">
        <Link href="/admin"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/40 hover:text-white hover:bg-white/5 transition-all">
          <ShieldCheck className="h-4 w-4" />
          Switch to Admin
        </Link>
      </div>
    </aside>
  )
}
