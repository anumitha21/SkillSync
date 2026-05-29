'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, FolderGit2, Award, Trophy } from 'lucide-react'

const initialItems = [
  { id: '1', type: 'Project', title: 'SysWatch AI', student: 'Anumitha R', description: 'Multi-Agent AI system for automated server monitoring', tech: ['Python', 'LangGraph', 'Groq LLM'], time: '2h ago', icon: 'project' },
  { id: '2', type: 'Certificate', title: 'AWS Cloud Practitioner', student: 'Rahul Kumar', description: 'Amazon Web Services certification', tech: [], time: '5h ago', icon: 'cert' },
  { id: '3', type: 'Achievement', title: '1st Place — HackFest 2024', student: 'Priya S', description: 'National level hackathon — SP Office, Namakkal', tech: [], time: '1d ago', icon: 'achievement' },
  { id: '4', type: 'Project', title: 'Policy Compliance AI', student: 'Anumitha R', description: 'AI-powered contract clause compliance checker', tech: ['Python', 'FastAPI', 'ChromaDB'], time: '1d ago', icon: 'project' },
  { id: '5', type: 'Certificate', title: 'Databricks Lakehouse', student: 'Sneha M', description: 'Databricks certified professional', tech: [], time: '2d ago', icon: 'cert' },
]

const ICON_MAP: Record<string, React.ReactNode> = {
  project: <FolderGit2 className="h-5 w-5 text-violet-600" />,
  cert: <Award className="h-5 w-5 text-emerald-600" />,
  achievement: <Trophy className="h-5 w-5 text-amber-600" />,
}

const ICON_BG: Record<string, string> = {
  project: 'bg-violet-50',
  cert: 'bg-emerald-50',
  achievement: 'bg-amber-50',
}

export default function ApprovalsPage() {
  const [items, setItems] = useState(initialItems)
  const [approved, setApproved] = useState<string[]>([])

  function approve(id: string) {
    setApproved([...approved, id])
    setTimeout(() => setItems((prev) => prev.filter((i) => i.id !== id)), 500)
  }

  function reject(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Approvals</h1>
          <p className="text-slate-500 text-sm mt-1">
            {items.length === 0 ? 'All caught up!' : `${items.length} items waiting for review`}
          </p>
        </div>
        {items.length > 0 && (
          <span className="px-3 py-1.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
            {items.length} pending
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-emerald-200 p-12 text-center shadow-sm">
          <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
          <p className="text-slate-700 font-semibold">All caught up!</p>
          <p className="text-slate-400 text-sm mt-1">No pending approvals at this time.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id}
              className={`bg-white rounded-2xl border border-slate-200 p-5 shadow-sm transition-all ${approved.includes(item.id) ? 'opacity-50 scale-95' : 'hover:shadow-md'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${ICON_BG[item.icon]}`}>
                    {ICON_MAP[item.icon]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{item.type}</span>
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      by <span className="font-medium text-slate-600">{item.student}</span> · {item.time}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">{item.description}</p>
                    {item.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {item.tech.map((t) => (
                          <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => approve(item.id)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition-colors">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button onClick={() => reject(item.id)}
                    className="flex items-center gap-1.5 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium rounded-lg transition-colors border border-red-200">
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
