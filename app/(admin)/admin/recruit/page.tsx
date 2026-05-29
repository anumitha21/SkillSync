'use client'

import { useState } from 'react'
import { Briefcase, CheckCircle2, XCircle, ExternalLink, Play } from 'lucide-react'

const COMPANIES = [
  { id: 'aws', name: 'Amazon Web Services', requires: { aws_certified: true, min_cgpa: 7.5, min_leetcode: 200, skills: ['Python', 'AWS', 'Docker'] } },
  { id: 'tcs', name: 'TCS', requires: { lingua_certified: true, min_cgpa: 7.0, min_skillrack: 800, skills: ['Java', 'SQL'] } },
  { id: 'zoho', name: 'Zoho', requires: { min_cgpa: 7.0, min_leetcode: 100, min_skillrack: 750, skills: ['Python', 'React'] } },
  { id: 'infosys', name: 'Infosys', requires: { lingua_certified: true, min_cgpa: 6.5, min_skillrack: 700, skills: [] } },
  { id: 'google', name: 'Google', requires: { min_cgpa: 8.0, min_leetcode: 300, skills: ['Python', 'Algorithms'] } },
  { id: 'custom', name: 'Custom Filter', requires: {} },
]

const BATCHES = ['All', '2021-2025', '2022-2026', '2023-2027', '2024-2028', '2020-2024', '2019-2023', '2018-2022', '2017-2021', '2016-2020']

const allStudents = [
  { id: '1', name: 'Kavya R', username: 'kavya', batch: '2021-2025', dept: 'CSE', cgpa: 8.8, skills: ['Python', 'React', 'AWS', 'Docker', 'Java'], hackathons: 6, hackathon_prize: 75000, leetcode_solved: 320, leetcode_rating: 1820, skillrack_score: 940, aws_certified: true, lingua_certified: true, video_url: 'https://youtube.com', is_verified: true },
  { id: '2', name: 'Priya S', username: 'priya', batch: '2021-2025', dept: 'CSE', cgpa: 9.1, skills: ['Python', 'AWS', 'SQL', 'Algorithms'], hackathons: 5, hackathon_prize: 50000, leetcode_solved: 280, leetcode_rating: 1750, skillrack_score: 910, aws_certified: true, lingua_certified: false, video_url: 'https://youtube.com', is_verified: true },
  { id: '3', name: 'Anumitha R', username: 'anumitha', batch: '2022-2026', dept: 'CSE', cgpa: 8.02, skills: ['Python', 'LangChain', 'React', 'FastAPI'], hackathons: 3, hackathon_prize: 30000, leetcode_solved: 150, leetcode_rating: 1488, skillrack_score: 870, aws_certified: false, lingua_certified: true, video_url: 'https://youtube.com', is_verified: true },
  { id: '4', name: 'Sneha M', username: 'sneha', batch: '2022-2026', dept: 'CSE', cgpa: 8.5, skills: ['Java', 'SQL', 'Python', 'Docker', 'AWS'], hackathons: 4, hackathon_prize: 45000, leetcode_solved: 210, leetcode_rating: 1620, skillrack_score: 895, aws_certified: true, lingua_certified: true, video_url: '', is_verified: true },
  { id: '5', name: 'Rahul Kumar', username: 'rahul', batch: '2023-2027', dept: 'IT', cgpa: 7.8, skills: ['Java', 'SQL', 'React'], hackathons: 2, hackathon_prize: 10000, leetcode_solved: 95, leetcode_rating: 1320, skillrack_score: 780, aws_certified: false, lingua_certified: false, video_url: '', is_verified: false },
  { id: '6', name: 'Divya K', username: 'divya', batch: '2021-2025', dept: 'IT', cgpa: 8.3, skills: ['Python', 'React', 'SQL', 'AWS'], hackathons: 3, hackathon_prize: 25000, leetcode_solved: 190, leetcode_rating: 1580, skillrack_score: 860, aws_certified: true, lingua_certified: false, video_url: 'https://youtube.com', is_verified: true },
  { id: '7', name: 'Karthik S', username: 'karthik', batch: '2022-2026', dept: 'CSE', cgpa: 7.9, skills: ['Java', 'SQL', 'Python'], hackathons: 2, hackathon_prize: 15000, leetcode_solved: 130, leetcode_rating: 1410, skillrack_score: 810, aws_certified: false, lingua_certified: true, video_url: '', is_verified: false },
]

export default function RecruitPage() {
  const [selectedCompany, setSelectedCompany] = useState('custom')
  const [batch, setBatch] = useState('All')
  const [dept, setDept] = useState('All')
  const [minCgpa, setMinCgpa] = useState('')
  const [minLeetcode, setMinLeetcode] = useState('')
  const [minSkillrack, setMinSkillrack] = useState('')
  const [minPrize, setMinPrize] = useState('')
  const [requireAws, setRequireAws] = useState(false)
  const [requireLingua, setRequireLingua] = useState(false)
  const [requireVideo, setRequireVideo] = useState(false)
  const [skillInput, setSkillInput] = useState('')
  const [shortlisted, setShortlisted] = useState<string[]>([])

  function applyCompanyPreset(id: string) {
    setSelectedCompany(id)
    const c = COMPANIES.find((c) => c.id === id)
    if (!c || id === 'custom') return
    setMinCgpa(c.requires.min_cgpa?.toString() ?? '')
    setMinLeetcode((c.requires as any).min_leetcode?.toString() ?? '')
    setMinSkillrack((c.requires as any).min_skillrack?.toString() ?? '')
    setRequireAws(!!(c.requires as any).aws_certified)
    setRequireLingua(!!(c.requires as any).lingua_certified)
    setSkillInput(c.requires.skills?.join(', ') ?? '')
  }

  const requiredSkills = skillInput.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)

  const filtered = allStudents.filter((s) => {
    if (batch !== 'All' && s.batch !== batch) return false
    if (dept !== 'All' && s.dept !== dept) return false
    if (minCgpa && s.cgpa < Number(minCgpa)) return false
    if (minLeetcode && s.leetcode_solved < Number(minLeetcode)) return false
    if (minSkillrack && s.skillrack_score < Number(minSkillrack)) return false
    if (minPrize && s.hackathon_prize < Number(minPrize)) return false
    if (requireAws && !s.aws_certified) return false
    if (requireLingua && !s.lingua_certified) return false
    if (requireVideo && !s.video_url) return false
    if (requiredSkills.length > 0) {
      const studentSkills = s.skills.map((sk) => sk.toLowerCase())
      if (!requiredSkills.every((rs) => studentSkills.some((ss) => ss.includes(rs)))) return false
    }
    return true
  })

  function toggleShortlist(id: string) {
    setShortlisted((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-purple-500" /> Recruit / Shortlist
          </h1>
          <p className="text-slate-500 text-sm mt-1">Filter students by company requirements or custom criteria</p>
        </div>
        {shortlisted.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-xl">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-700">{shortlisted.length} shortlisted</span>
          </div>
        )}
      </div>

      {/* Company presets */}
      <div>
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Company Presets</p>
        <div className="flex flex-wrap gap-2">
          {COMPANIES.map((c) => (
            <button key={c.id} onClick={() => applyCompanyPreset(c.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                selectedCompany === c.id
                  ? 'bg-purple-600 text-white border-purple-600 shadow-lg shadow-purple-500/20'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300'
              }`}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <p className="text-sm font-bold text-slate-700">Filter Criteria</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500">Batch</label>
            <select value={batch} onChange={(e) => setBatch(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
              {BATCHES.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500">Department</label>
            <select value={dept} onChange={(e) => setDept(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option value="All">All</option>
              <option>CSE</option><option>IT</option><option>ECE</option><option>EEE</option><option>MECH</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500">Min CGPA</label>
            <input value={minCgpa} onChange={(e) => setMinCgpa(e.target.value)}
              type="number" step="0.1" placeholder="e.g. 7.5"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500">Min LeetCode Solved</label>
            <input value={minLeetcode} onChange={(e) => setMinLeetcode(e.target.value)}
              type="number" placeholder="e.g. 150"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500">Min SkillRack Score</label>
            <input value={minSkillrack} onChange={(e) => setMinSkillrack(e.target.value)}
              type="number" placeholder="e.g. 800"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-500">Min Hackathon Prize (₹)</label>
            <input value={minPrize} onChange={(e) => setMinPrize(e.target.value)}
              type="number" placeholder="e.g. 10000"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
          <div className="space-y-1 col-span-2">
            <label className="text-xs font-semibold text-slate-500">Required Skills (comma separated)</label>
            <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
              placeholder="e.g. Python, AWS, React"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={requireAws} onChange={(e) => setRequireAws(e.target.checked)}
              className="w-4 h-4 accent-purple-600" />
            <span className="text-sm font-medium text-slate-700">AWS Certified</span>
            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-medium">Mandatory</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={requireLingua} onChange={(e) => setRequireLingua(e.target.checked)}
              className="w-4 h-4 accent-purple-600" />
            <span className="text-sm font-medium text-slate-700">LinguaSkills Certified</span>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-medium">Mandatory</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={requireVideo} onChange={(e) => setRequireVideo(e.target.checked)}
              className="w-4 h-4 accent-purple-600" />
            <span className="text-sm font-medium text-slate-700">Has Intro Video</span>
          </label>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-700">
            {filtered.length} student{filtered.length !== 1 ? 's' : ''} match your criteria
          </p>
          {filtered.length > 0 && (
            <button onClick={() => setShortlisted(filtered.map((s) => s.id))}
              className="text-xs text-purple-600 hover:underline font-medium">
              Shortlist all
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <XCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">No students match the current filters</p>
            <p className="text-slate-400 text-sm mt-1">Try relaxing some criteria</p>
          </div>
        ) : (
          filtered.map((s) => (
            <div key={s.id}
              className={`bg-white rounded-2xl border p-5 shadow-sm hover:shadow-md transition-all ${
                shortlisted.includes(s.id) ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'
              }`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {s.name[0]}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-bold text-slate-900">{s.name}</p>
                      {s.is_verified && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                      <span className="text-xs text-slate-400">@{s.username} · {s.batch} · {s.dept}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-lg font-medium">CGPA {s.cgpa}</span>
                      <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-lg font-medium">💻 LC {s.leetcode_solved} solved · {s.leetcode_rating} rating</span>
                      <span className="text-xs bg-violet-50 text-violet-700 px-2 py-1 rounded-lg font-medium">📊 SR {s.skillrack_score}</span>
                      <span className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-lg font-medium">🏆 {s.hackathons} hackathons · ₹{(s.hackathon_prize / 1000).toFixed(0)}K prize</span>
                      {s.aws_certified && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-lg font-medium">✓ AWS</span>}
                      {s.lingua_certified && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-lg font-medium">✓ LinguaSkills</span>}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {s.skills.map((sk) => (
                        <span key={sk}
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            requiredSkills.includes(sk.toLowerCase())
                              ? 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-400'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {s.video_url && (
                    <a href={s.video_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium rounded-lg transition-colors">
                      <Play className="h-3.5 w-3.5" /> Video
                    </a>
                  )}
                  <a href={`/${s.username}`} target="_blank" rel="noopener noreferrer"
                    className="p-2 text-slate-400 hover:text-slate-700 transition-colors">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button onClick={() => toggleShortlist(s.id)}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      shortlisted.includes(s.id)
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}>
                    {shortlisted.includes(s.id) ? '✓ Shortlisted' : 'Shortlist'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
