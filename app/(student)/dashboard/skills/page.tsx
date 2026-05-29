'use client'

import { useState } from 'react'
import { Plus, X } from 'lucide-react'

const initialSkills = [
  { id: '1', name: 'Python', category: 'Backend', proficiency: 'advanced' },
  { id: '2', name: 'LangChain', category: 'ML/AI', proficiency: 'advanced' },
  { id: '3', name: 'React', category: 'Frontend', proficiency: 'intermediate' },
  { id: '4', name: 'Next.js', category: 'Frontend', proficiency: 'intermediate' },
  { id: '5', name: 'FastAPI', category: 'Backend', proficiency: 'advanced' },
  { id: '6', name: 'PostgreSQL', category: 'Database', proficiency: 'intermediate' },
  { id: '7', name: 'Docker', category: 'DevOps', proficiency: 'beginner' },
  { id: '8', name: 'AWS', category: 'DevOps', proficiency: 'beginner' },
  { id: '9', name: 'LangGraph', category: 'ML/AI', proficiency: 'advanced' },
  { id: '10', name: 'Groq LLM', category: 'ML/AI', proficiency: 'intermediate' },
  { id: '11', name: 'TypeScript', category: 'Frontend', proficiency: 'intermediate' },
  { id: '12', name: 'Streamlit', category: 'ML/AI', proficiency: 'advanced' },
]

const CATEGORIES = ['Frontend', 'Backend', 'ML/AI', 'DevOps', 'Database', 'Design', 'Other']
const PROFICIENCY_STYLES = {
  beginner: 'bg-slate-100 text-slate-600',
  intermediate: 'bg-blue-100 text-blue-700',
  advanced: 'bg-violet-100 text-violet-700',
}

export default function SkillsPage() {
  const [skills, setSkills] = useState(initialSkills)
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Frontend')
  const [proficiency, setProficiency] = useState('beginner')

  function addSkill() {
    if (!name.trim()) return
    setSkills([...skills, { id: Date.now().toString(), name, category, proficiency }])
    setName('')
    setShowForm(false)
  }

  const grouped = CATEGORIES.reduce<Record<string, typeof skills>>((acc, cat) => {
    const items = skills.filter((s) => s.category === cat)
    if (items.length) acc[cat] = items
    return acc
  }, {})

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Skills</h1>
          <p className="text-slate-500 text-sm mt-1">{skills.length} skills across {Object.keys(grouped).length} categories</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="h-4 w-4" /> Add Skill
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">New Skill</h3>
          <div className="flex flex-wrap gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Skill name"
              className="flex-1 min-w-[160px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={proficiency} onChange={(e) => setProficiency(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button onClick={addSkill}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              Add
            </button>
            <button onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">{cat}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <div key={skill.id} className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full group">
                  <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PROFICIENCY_STYLES[skill.proficiency as keyof typeof PROFICIENCY_STYLES]}`}>
                    {skill.proficiency}
                  </span>
                  <button onClick={() => setSkills(skills.filter((s) => s.id !== skill.id))}
                    className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="h-3 w-3 text-slate-400 hover:text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
