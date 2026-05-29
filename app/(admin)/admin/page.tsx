import Link from 'next/link'
import { Users, ShieldCheck, Clock, TrendingUp, ArrowRight, CheckCircle2, XCircle } from 'lucide-react'

const stats = [
  { label: 'Total Students', value: 248, icon: Users, change: '+12 this week', color: 'bg-blue-50 text-blue-600' },
  { label: 'Verified Students', value: 134, icon: ShieldCheck, change: '54% verified', color: 'bg-emerald-50 text-emerald-600' },
  { label: 'Pending Approvals', value: 18, icon: Clock, change: '5 urgent', color: 'bg-amber-50 text-amber-600' },
  { label: 'Avg Completion', value: '67%', icon: TrendingUp, change: '+5% this month', color: 'bg-violet-50 text-violet-600' },
]

const topStudents = [
  { name: 'Anumitha R', username: 'anumitha', cgpa: 8.02, hackathons: 3, skills: 12, completion: 90, verified: true, avatar: 'A' },
  { name: 'Priya S', username: 'priya', cgpa: 9.1, hackathons: 5, skills: 10, completion: 85, verified: true, avatar: 'P' },
  { name: 'Rahul Kumar', username: 'rahul', cgpa: 7.8, hackathons: 2, skills: 8, completion: 75, verified: false, avatar: 'R' },
  { name: 'Sneha M', username: 'sneha', cgpa: 8.5, hackathons: 4, skills: 15, completion: 88, verified: true, avatar: 'S' },
  { name: 'Arjun V', username: 'arjun', cgpa: 7.2, hackathons: 1, skills: 6, completion: 60, verified: false, avatar: 'A' },
]

const pendingItems = [
  { title: 'SysWatch AI', student: 'Anumitha R', type: 'Project', time: '2h ago' },
  { title: 'AWS Cloud Practitioner', student: 'Rahul Kumar', type: 'Certificate', time: '5h ago' },
  { title: '1st Place HackFest 2024', student: 'Priya S', type: 'Achievement', time: '1d ago' },
]

export default function AdminPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
          <p className="text-slate-500 text-sm mt-1">Platform activity at a glance</p>
        </div>
        <Link href="/admin/approvals"
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Clock className="h-4 w-4" />
          Review Approvals
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, change, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
            <p className="text-sm font-medium text-slate-600 mt-0.5">{label}</p>
            <p className="text-xs text-slate-400 mt-1">{change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Students */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-slate-700">Top Students</h2>
            <Link href="/admin/students" className="text-xs text-purple-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {topStudents.map((s, i) => (
              <div key={s.username} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 w-4">#{i + 1}</span>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                    {s.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-slate-800">{s.name}</p>
                      {s.verified && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-slate-400">@{s.username} · {s.skills} skills · {s.hackathons} hackathons</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-700">CGPA {s.cgpa}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="h-1 w-16 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" style={{ width: `${s.completion}%` }} />
                      </div>
                      <span className="text-xs text-slate-400">{s.completion}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-slate-700">Pending Approvals</h2>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">{pendingItems.length} new</span>
          </div>
          <div className="space-y-3">
            {pendingItems.map((item, i) => (
              <div key={i} className="p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{item.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{item.student} · {item.time}</p>
                  </div>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full shrink-0">{item.type}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-medium rounded-lg transition-colors">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium rounded-lg transition-colors">
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
          <Link href="/admin/approvals"
            className="flex items-center justify-center gap-1 mt-4 text-xs text-purple-600 hover:underline">
            View all approvals <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  )
}
