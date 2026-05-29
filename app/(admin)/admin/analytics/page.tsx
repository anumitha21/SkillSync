import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

const topByCgpa = [
  { id: '1', username: 'priya', full_name: 'Priya S', cgpa: 9.1, college: 'Anna University', is_verified: true },
  { id: '2', username: 'kavya', full_name: 'Kavya R', cgpa: 8.8, college: 'Coimbatore Institute', is_verified: true },
  { id: '3', username: 'sneha', full_name: 'Sneha M', cgpa: 8.5, college: 'SRM', is_verified: true },
  { id: '4', username: 'anumitha', full_name: 'Anumitha R', cgpa: 8.02, college: 'MIT', is_verified: true },
  { id: '5', username: 'rahul', full_name: 'Rahul Kumar', cgpa: 7.8, college: 'VIT', is_verified: false },
]

const topByHackathons = [
  { id: '1', username: 'kavya', full_name: 'Kavya R', hackathonCount: 6, skillCount: 14 },
  { id: '2', username: 'priya', full_name: 'Priya S', hackathonCount: 5, skillCount: 10 },
  { id: '3', username: 'sneha', full_name: 'Sneha M', hackathonCount: 4, skillCount: 15 },
  { id: '4', username: 'anumitha', full_name: 'Anumitha R', hackathonCount: 3, skillCount: 12 },
  { id: '5', username: 'rahul', full_name: 'Rahul Kumar', hackathonCount: 2, skillCount: 8 },
]

const topByCompletion = [
  { id: '1', username: 'kavya', full_name: 'Kavya R', profile_completeness: 92 },
  { id: '2', username: 'anumitha', full_name: 'Anumitha R', profile_completeness: 90 },
  { id: '3', username: 'sneha', full_name: 'Sneha M', profile_completeness: 88 },
  { id: '4', username: 'priya', full_name: 'Priya S', profile_completeness: 85 },
  { id: '5', username: 'rahul', full_name: 'Rahul Kumar', profile_completeness: 75 },
]

const COLORS = ['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500']

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
        <p className="text-slate-500 text-sm mt-1">Discover top-performing students</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Avg CGPA', value: '8.4' },
          { label: 'Avg Skills', value: '11' },
          { label: 'Avg Hackathons', value: '3.2' },
          { label: 'Avg Completion', value: '78%' },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-center">
            <p className="text-3xl font-bold text-slate-900">{value}</p>
            <p className="text-sm text-slate-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top by CGPA */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-700 mb-5">🎓 Top by CGPA</h2>
          <div className="space-y-3">
            {topByCgpa.map((s, i) => (
              <div key={s.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full ${COLORS[i]} flex items-center justify-center text-white text-xs font-bold`}>
                    {i + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <p className="text-sm font-semibold text-slate-800">{s.full_name}</p>
                      {s.is_verified && <CheckCircle2 className="h-3 w-3 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-slate-400">{s.college}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-700">{s.cgpa}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top by Hackathons */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-700 mb-5">🏆 Top by Hackathons</h2>
          <div className="space-y-3">
            {topByHackathons.map((s, i) => (
              <div key={s.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full ${COLORS[i]} flex items-center justify-center text-white text-xs font-bold`}>
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{s.full_name}</p>
                    <p className="text-xs text-slate-400">{s.skillCount} skills</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-700">{s.hackathonCount} 🏆</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top by Completion */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-700 mb-5">📊 Top by Completion</h2>
          <div className="space-y-4">
            {topByCompletion.map((s, i) => (
              <div key={s.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-5 h-5 rounded-full ${COLORS[i]} flex items-center justify-center text-white text-xs font-bold`}>
                      {i + 1}
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{s.full_name}</p>
                  </div>
                  <span className="text-xs font-bold text-slate-600">{s.profile_completeness}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden ml-7">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all"
                    style={{ width: `${s.profile_completeness}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
