import Link from 'next/link'
import { LayoutDashboard, ShieldCheck, Zap, Trophy, FileText, Globe } from 'lucide-react'

export default function RootPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold">SkillShowcase</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors">
            Student
          </Link>
          <Link href="/admin" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-sm font-medium rounded-lg transition-colors">
            Admin Panel
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-5xl mx-auto px-8 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
          Now live — Student Skill Showcase Platform
        </div>

        <h1 className="text-6xl font-extrabold leading-tight mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent">
          Showcase Your Skills.<br />Get Discovered.
        </h1>

        <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10">
          Build your professional digital profile, showcase projects and achievements,
          generate your resume, and get discovered by top recruiters.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link href="/dashboard"
            className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40">
            <LayoutDashboard className="h-5 w-5" />
            Student Dashboard
          </Link>
          <Link href="/admin"
            className="flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-semibold text-lg transition-all">
            <ShieldCheck className="h-5 w-5" />
            Admin Panel
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-8 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Zap, label: 'Skills Tracking', desc: 'Categorized skill management' },
            { icon: Trophy, label: 'Achievements', desc: 'Hackathons, awards & more' },
            { icon: FileText, label: 'Resume Builder', desc: 'Auto-generate & export PDF' },
            { icon: Globe, label: 'Portfolio', desc: 'Public profile at /username' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3">
                <Icon className="h-5 w-5 text-blue-400" />
              </div>
              <p className="font-semibold text-sm">{label}</p>
              <p className="text-xs text-white/50 mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
