'use client'

import { useState } from 'react'
import { Search, CheckCircle2, ExternalLink, Play } from 'lucide-react'

const BATCHES = ['All', '2021-2025', '2022-2026', '2023-2027', '2024-2028', '2020-2024', '2019-2023', '2018-2022', '2017-2021', '2016-2020']

const mockStudents = [
  { id: '1', username: 'anumitha', full_name: 'Anumitha R', email: 'anumitha@example.com', batch: '2022-2026', dept: 'CSE', cgpa: 8.02, profile_completeness: 90, is_verified: true, skills: 12, hackathons: 3, hackathon_prize: 30000, leetcode_solved: 150, leetcode_rating: 1488, skillrack_score: 870, aws_certified: false, lingua_certified: true, video_url: 'https://youtube.com' },
  { id: '2', username: 'priya', full_name: 'Priya S', email: 'priya@example.com', batch: '2021-2025', dept: 'CSE', cgpa: 9.1, profile_completeness: 85, is_verified: true, skills: 10, hackathons: 5, hackathon_prize: 50000, leetcode_solved: 280, leetcode_rating: 1750, skillrack_score: 910, aws_certified: true, lingua_certified: false, video_url: 'https://youtube.com' },
  { id: '3', username: 'rahul', full_name: 'Rahul Kumar', email: 'rahul@example.com', batch: '2023-2027', dept: 'IT', cgpa: 7.8, profile_completeness: 75, is_verified: false, skills: 8, hackathons: 2, hackathon_prize: 10000, leetcode_solved: 95, leetcode_rating: 1320, skillrack_score: 780, aws_certified: false, lingua_certified: false, video_url: '' },
  { id: '4', username: 'sneha', full_name: 'Sneha M', email: 'sneha@example.com', batch: '2022-2026', dept: 'CSE', cgpa: 8.5, profile_completeness: 88, is_verified: true, skills: 15, hackathons: 4, hackathon_prize: 45000, leetcode_solved: 210, leetcode_rating: 1620, skillrack_score: 895, aws_certified: true, lingua_certified: true, video_url: '' },
  { id: '5', username: 'arjun', full_name: 'Arjun V', email: 'arjun@example.com', batch: '2023-2027', dept: 'ECE', cgpa: 7.2, profile_completeness: 60, is_verified: false, skills: 6, hackathons: 1, hackathon_prize: 5000, leetcode_solved: 60, leetcode_rating: 1180, skillrack_score: 720, aws_certified: false, lingua_certified: false, video_url: '' },
  { id: '6', username: 'kavya', full_name: 'Kavya R', email: 'kavya@example.com', batch: '2021-2025', dept: 'CSE', cgpa: 8.8, profile_completeness: 92, is_verified: true, skills: 14, hackathons: 6, hackathon_prize: 75000, leetcode_solved: 320, leetcode_rating: 1820, skillrack_score: 940, aws_certified: true, lingua_certified: true, video_url: 'https://youtube.com' },
  { id: '7', username: 'divya', full_name: 'Divya K', email: 'divya@example.com', batch: '2021-2025', dept: 'IT', cgpa: 8.3, profile_completeness: 82, is_verified: true, skills: 11, hackathons: 3, hackathon_prize: 25000, leetcode_solved: 190, leetcode_rating: 1580, skillrack_score: 860, aws_certified: true, lingua_certified: false, video_url: 'https://youtube.com' },
  { id: '8', username: 'karthik', full_name: 'Karthik S', email: 'karthik@example.com', batch: '2022-2026', dept: 'CSE', cgpa: 7.9, profile_completeness: 70, is_verified: false, skills: 9, hackathons: 2, hackathon_prize: 15000, leetcode_solved: 130, leetcode_rating: 1410, skillrack_score: 810, aws_certified: false, lingua_certified: true, video_url: '' },
]

const COLORS = ['bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500', 'bg-pink-500', 'bg-indigo-500']

export default function StudentsPage() {
  const [students, setStudents] = useState(mockStudents)
  const [search, setSearch] = useState('')
  const [batch, setBatch] = useState('All')
  const [dept, setDept] = useState('All')
  const [minCgpa, setMinCgpa] = useState('')

  const filtered = students.filter((s) => {
    const matchSearch = !search || s.full_name.toLowerCase().includes(search.toLowerCase()) || s.username.includes(search.toLowerCase())
    const matchBatch = batch === 'All' || s.batch === batch
    const matchDept = dept === 'All' || s.dept === dept
    const matchCgpa = !minCgpa || s.cgpa >= Number(minCgpa)
    return matchSearch && matchBatch && matchDept && matchCgpa
  })

  function toggleVerify(id: string) {
    setStudents(students.map((s) => s.id === id ? { ...s, is_verified: !s.is_verified } : s))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Students</h1>
          <p className="text-slate-500 text-sm mt-1">{filtered.length} of {students.length} students</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or username..."
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <select value={batch} onChange={(e) => setBatch(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
          {BATCHES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select value={dept} onChange={(e) => setDept(e.target.value)}
          className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
          <option value="All">All Depts</option>
          <option>CSE</option><option>IT</option><option>ECE</option><option>EEE</option><option>MECH</option>
        </select>
        <input value={minCgpa} onChange={(e) => setMinCgpa(e.target.value)}
          type="number" step="0.1" placeholder="Min CGPA"
          className="w-28 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
      </div>

      {/* Students list */}
      <div className="space-y-3">
        {filtered.map((student, i) => (
          <div key={student.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full ${COLORS[i % COLORS.length]} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {student.full_name[0]}
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-slate-900">{student.full_name}</p>
                      {student.is_verified && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-slate-400">@{student.username} · {student.email}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Batch: <span className="font-medium text-slate-600">{student.batch}</span> ·
                      Dept: <span className="font-medium text-slate-600">{student.dept}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-lg font-medium">CGPA {student.cgpa}</span>
                    <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-lg font-medium">💻 LC {student.leetcode_solved} · {student.leetcode_rating}</span>
                    <span className="text-xs bg-violet-50 text-violet-700 px-2 py-1 rounded-lg font-medium">📊 SR {student.skillrack_score}</span>
                    <span className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-lg font-medium">🏆 {student.hackathons} · ₹{(student.hackathon_prize / 1000).toFixed(0)}K</span>
                    <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg font-medium">⚡ {student.skills} skills</span>
                    {student.aws_certified && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-lg font-medium">✓ AWS</span>}
                    {student.lingua_certified && <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-lg font-medium">✓ LinguaSkills</span>}
                  </div>

                  <div className="flex items-center gap-1">
                    <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" style={{ width: `${student.profile_completeness}%` }} />
                    </div>
                    <span className="text-xs text-slate-400">{student.profile_completeness}% complete</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {student.video_url && (
                  <a href={student.video_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium rounded-lg transition-colors">
                    <Play className="h-3.5 w-3.5" /> Video
                  </a>
                )}
                <a href={`/${student.username}`} target="_blank" rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-slate-700 transition-colors">
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button onClick={() => toggleVerify(student.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    student.is_verified
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}>
                  {student.is_verified ? 'Unverify' : 'Verify'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
