'use client'

import { useState } from 'react'
import { Plus, Award, ExternalLink, X, CheckCircle2, Clock } from 'lucide-react'

const initialCerts = [
  { id: '1', title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', issue_date: '2024-03-15', credential_url: 'https://aws.amazon.com', is_approved: true },
  { id: '2', title: 'LangChain & LLM Development', issuer: 'DeepLearning.AI', issue_date: '2024-01-10', credential_url: 'https://deeplearning.ai', is_approved: true },
  { id: '3', title: 'Databricks Lakehouse Fundamentals', issuer: 'Databricks', issue_date: '2024-05-20', credential_url: 'https://databricks.com', is_approved: false },
  { id: '4', title: 'Python for Data Science', issuer: 'Coursera', issue_date: '2023-11-05', credential_url: 'https://coursera.org', is_approved: true },
]

export default function CertificatesPage() {
  const [certs, setCerts] = useState(initialCerts)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', issuer: '', issue_date: '', credential_url: '' })

  function addCert() {
    if (!form.title.trim()) return
    setCerts([...certs, { id: Date.now().toString(), ...form, is_approved: false }])
    setForm({ title: '', issuer: '', issue_date: '', credential_url: '' })
    setShowForm(false)
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Certificates</h1>
          <p className="text-slate-500 text-sm mt-1">{certs.length} certificates · {certs.filter((c) => c.is_approved).length} verified</p>
        </div>
        <button onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="h-4 w-4" /> Add Certificate
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-semibold text-slate-700">New Certificate</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Certificate title *"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              placeholder="Issuing organization"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input value={form.issue_date} onChange={(e) => setForm({ ...form, issue_date: e.target.value })}
              type="date"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input value={form.credential_url} onChange={(e) => setForm({ ...form, credential_url: e.target.value })}
              placeholder="Credential URL"
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div className="flex gap-3">
            <button onClick={addCert}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              Save
            </button>
            <button onClick={() => setShowForm(false)}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certs.map((cert) => (
          <div key={cert.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{cert.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{cert.issuer}</p>
                  {cert.issue_date && (
                    <p className="text-xs text-slate-400 mt-1">
                      {new Date(cert.issue_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {cert.is_approved
                  ? <span className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium"><CheckCircle2 className="h-3 w-3" />Verified</span>
                  : <span className="flex items-center gap-1 text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium"><Clock className="h-3 w-3" />Pending</span>
                }
                <button onClick={() => setCerts(certs.filter((c) => c.id !== cert.id))}>
                  <X className="h-4 w-4 text-slate-300 hover:text-red-500 transition-colors" />
                </button>
              </div>
            </div>
            {cert.credential_url && (
              <a href={cert.credential_url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 mt-3 transition-colors">
                <ExternalLink className="h-3 w-3" /> View Credential
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
