'use client'

import { useState } from 'react'
import { Plus, Trophy, ExternalLink, X, CheckCircle2, Clock } from 'lucide-react'

const initialAchievements = [
  { id: '1', title: '1st Place — HackFest 2024', description: 'National level hackathon in association with SP Office, Namakkal & StartupTN', date: '2024-04-10', type: 'hackathon', proof_url: '', is_approved: true },
  { id: '2', title: '3rd Place — Hack-N-Thon x Adya', description: 'Web development and AI automation hackathon', date: '2024-02-15', type: 'hackathon', proof_url: '', is_approved: true },
  { id: '3', title: 'Best AI Project Award', description: 'Awarded for SysWatch AI at college tech fest', date: '2024-03-20', type: 'award', proof_url: '', is_approved: false },
  { id: '4', title: 'LeetCode — Max Rating 1488', description: 'Solved 150+ problems · Global Rank: 364,728', date: '2024-05-01', type: 'other', proof_url: 'https://leetcode.com', is_approved: true },
]

const TYPE_STYLES: Record<string, string> = {
  hackathon: 'bg-blue-50 text-blue-700',
  award: 'bg-amber-50 text-amber-700',
  publication: 'bg-violet-50 text-violet-700',
  other: 'bg-slate-100 text-slate-600',
}

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState(initialAchievements)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', date: '', type: 'hackathon', proof_url: '', prize_amount: '' })

  function addAchievement() {
    if (!form.title.trim()) return
    setAchievements([...achievements, { id: Date.now().toString(), ...form, is_approved: false }])
    setForm({ title: '', description: '', date: '', type: 'hackathon', proof_url: '', prize_amount: '' })
    setShowForm(false)
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Achievements</h1>
          <p className="text-slate-500 text-sm mt-1">{achievements.length} achievements · {achievements.filter((a) => a.type === 'hackathon').length} hackathons</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="h-4 w-4" /> Add Achievement
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">New Achievement</h3>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Achievement title *"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Brief description" rows={2}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="hackathon">Hackathon</option>
              <option value="award">Award</option>
              <option value="publication">Publication</option>
              <option value="other">Other</option>
            </select>
            <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
              type="date"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input value={form.proof_url} onChange={(e) => setForm({ ...form, proof_url: e.target.value })}
              placeholder="Proof URL"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input value={form.prize_amount} onChange={(e) => setForm({ ...form, prize_amount: e.target.value })}
              type="number" placeholder="Prize Amount (₹) if any"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex gap-3">
            <button onClick={addAchievement}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">Save</button>
            <button onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {achievements.map((ach) => (
          <div key={ach.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">
                  <Trophy className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{ach.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{ach.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_STYLES[ach.type]}`}>
                      {ach.type.charAt(0).toUpperCase() + ach.type.slice(1)}
                    </span>
                    {ach.date && <span className="text-xs text-slate-400">{new Date(ach.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>}
                    {ach.is_approved
                      ? <span className="flex items-center gap-1 text-xs text-emerald-600"><CheckCircle2 className="h-3 w-3" />Verified</span>
                      : <span className="flex items-center gap-1 text-xs text-amber-600"><Clock className="h-3 w-3" />Pending</span>
                    }
                  </div>
                  {ach.proof_url && (
                    <a href={ach.proof_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-blue-600 hover:underline mt-1">
                      <ExternalLink className="h-3 w-3" /> View Proof
                    </a>
                  )}
                </div>
              </div>
              <button onClick={() => setAchievements(achievements.filter((a) => a.id !== ach.id))}>
                <X className="h-4 w-4 text-slate-300 hover:text-red-500 transition-colors" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
