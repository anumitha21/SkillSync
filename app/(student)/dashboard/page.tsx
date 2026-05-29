import Link from 'next/link'
import { Zap, FolderGit2, Award, Trophy, TrendingUp, ArrowRight, CheckCircle2, Clock } from 'lucide-react'

const stats = [
  { label: 'Skills', value: 12, icon: Zap, color: 'bg-blue-500', light: 'bg-blue-50 text-blue-600', change: '+3 this month' },
  { label: 'Projects', value: 5, icon: FolderGit2, color: 'bg-violet-500', light: 'bg-violet-50 text-violet-600', change: '3 approved' },
  { label: 'Certificates', value: 8, icon: Award, color: 'bg-emerald-500', light: 'bg-emerald-50 text-emerald-600', change: '6 verified' },
  { label: 'Achievements', value: 6, icon: Trophy, color: 'bg-amber-500', light: 'bg-amber-50 text-amber-600', change: '4 hackathons' },
]

const recentActivity = [
  { title: 'SysWatch AI project approved', time: '2 hours ago', type: 'approved' },
  { title: 'AWS Cloud Practitioner certificate added', time: '1 day ago', type: 'added' },
  { title: '1st Place HackFest 2024 pending review', time: '2 days ago', type: 'pending' },
  { title: 'Resume generated and downloaded', time: '3 days ago', type: 'resume' },
]

const skills = ['Python', 'LangChain', 'React', 'Next.js', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS']

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Anumitha 👋</h1>
          <p className="text-slate-500 text-sm mt-1">Your profile is 72% complete — keep going!</p>
        </div>
        <Link href="/dashboard/resume"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <TrendingUp className="h-4 w-4" />
          Generate Resume
        </Link>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-semibold text-slate-700">Profile Completeness</p>
          <span className="text-sm font-bold text-blue-600">72%</span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all" style={{ width: '72%' }} />
        </div>
        <div className="flex gap-4 mt-4">
          {['Profile Info', 'Skills', 'Projects', 'Certificates', 'Achievements'].map((s, i) => (
            <div key={s} className="flex items-center gap-1.5 text-xs">
              {i < 3
                ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                : <Clock className="h-3.5 w-3.5 text-slate-300" />}
              <span className={i < 3 ? 'text-slate-600' : 'text-slate-400'}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, light, change }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${light}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
            <p className="text-sm font-medium text-slate-600 mt-0.5">{label}</p>
            <p className="text-xs text-slate-400 mt-1">{change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  item.type === 'approved' ? 'bg-emerald-500' :
                  item.type === 'pending' ? 'bg-amber-500' : 'bg-blue-500'
                }`} />
                <div>
                  <p className="text-sm text-slate-700">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills preview */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-slate-700">Top Skills</h2>
            <Link href="/dashboard/skills" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Add Project', href: '/dashboard/projects', color: 'hover:border-violet-300 hover:bg-violet-50' },
          { label: 'Upload Certificate', href: '/dashboard/certificates', color: 'hover:border-emerald-300 hover:bg-emerald-50' },
          { label: 'Add Achievement', href: '/dashboard/achievements', color: 'hover:border-amber-300 hover:bg-amber-50' },
          { label: 'View Portfolio', href: '/anumitha', color: 'hover:border-blue-300 hover:bg-blue-50' },
        ].map(({ label, href, color }) => (
          <Link key={label} href={href}
            className={`flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 transition-all ${color}`}>
            {label}
            <ArrowRight className="h-4 w-4 text-slate-400" />
          </Link>
        ))}
      </div>
    </div>
  )
}
