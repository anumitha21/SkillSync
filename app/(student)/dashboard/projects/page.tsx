'use client'

import { useState } from 'react'
import { Plus, Github, ExternalLink, X, CheckCircle2, Clock } from 'lucide-react'

const initialProjects = [
  {
    id: '1', title: 'SysWatch AI', description: 'Built a production-ready Multi-Agent AI system for automated server monitoring and incident diagnosis, integrating log analysis, metric evaluation, and risk prediction.',
    tech_stack: ['Python', 'LangGraph', 'LangChain', 'Groq LLM', 'Pydantic'],
    github_url: 'https://github.com', live_url: '', is_approved: true,
  },
  {
    id: '2', title: 'Policy Compliance AI', description: 'AI-powered Policy Compliance system that automatically checks contract clauses against internal company policy documents, flags violations, scores risk, and generates corrected clause rewrites.',
    tech_stack: ['Python', 'Groq', 'LangGraph', 'ChromaDB', 'FastAPI', 'Streamlit'],
    github_url: 'https://github.com', live_url: 'https://demo.com', is_approved: true,
  },
  {
    id: '3', title: 'FMCG Sales Data Pipeline', description: 'Built a Databricks lakehouse pipeline for an FMCG acquisition scenario, integrating parent and acquired sales datasets into a unified analytics platform.',
    tech_stack: ['Python', 'Databricks', 'Apache Spark', 'SQL', 'Delta Lake', 'Amazon S3'],
    github_url: 'https://github.com', live_url: '', is_approved: false,
  },
]

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', tech_stack: '', github_url: '', live_url: '' })

  function addProject() {
    if (!form.title.trim()) return
    setProjects([...projects, {
      id: Date.now().toString(),
      title: form.title,
      description: form.description,
      tech_stack: form.tech_stack.split(',').map((t) => t.trim()).filter(Boolean),
      github_url: form.github_url,
      live_url: form.live_url,
      is_approved: false,
    }])
    setForm({ title: '', description: '', tech_stack: '', github_url: '', live_url: '' })
    setShowForm(false)
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
          <p className="text-slate-500 text-sm mt-1">{projects.length} projects · {projects.filter((p) => p.is_approved).length} approved</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">New Project</h3>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Project title *"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description (one bullet per line)"
            rows={3}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          <input value={form.tech_stack} onChange={(e) => setForm({ ...form, tech_stack: e.target.value })}
            placeholder="Tech stack (comma separated)"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <div className="grid grid-cols-2 gap-3">
            <input value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })}
              placeholder="GitHub URL"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input value={form.live_url} onChange={(e) => setForm({ ...form, live_url: e.target.value })}
              placeholder="Live URL"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex gap-3">
            <button onClick={addProject}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              Save Project
            </button>
            <button onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-2 mb-3">
              <h3 className="font-bold text-slate-900">{project.title}</h3>
              <div className="flex items-center gap-2 shrink-0">
                {project.is_approved
                  ? <span className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium"><CheckCircle2 className="h-3 w-3" /> Verified</span>
                  : <span className="flex items-center gap-1 text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium"><Clock className="h-3 w-3" /> Pending</span>
                }
                <button onClick={() => setProjects(projects.filter((p) => p.id !== project.id))}>
                  <X className="h-4 w-4 text-slate-300 hover:text-red-500 transition-colors" />
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-500 line-clamp-2 mb-3">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tech_stack.map((t) => (
                <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{t}</span>
              ))}
            </div>
            <div className="flex gap-4 pt-3 border-t border-slate-100">
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors">
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              )}
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 transition-colors">
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
