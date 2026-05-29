'use client'

import { useState } from 'react'
import { Trophy, Medal, Crown, CheckCircle2 } from 'lucide-react'

const BATCHES = ['2021-2025', '2022-2026', '2023-2027', '2024-2028', '2020-2024', '2019-2023', '2018-2022', '2017-2021', '2016-2020']

const students = [
  { id: '1', name: 'Kavya R', username: 'kavya', batch: '2021-2025', dept: 'CSE', cgpa: 8.8, skills: 14, hackathons: 6, hackathon_prize: 75000, leetcode_solved: 320, leetcode_rating: 1820, skillrack_score: 940, aws_certified: true, lingua_certified: true, video_url: 'https://youtube.com', is_verified: true },
  { id: '2', name: 'Priya S', username: 'priya', batch: '2021-2025', dept: 'CSE', cgpa: 9.1, skills: 10, hackathons: 5, hackathon_prize: 50000, leetcode_solved: 280, leetcode_rating: 1750, skillrack_score: 910, aws_certified: true, lingua_certified: false, video_url: 'https://youtube.com', is_verified: true },
  { id: '3', name: 'Anumitha R', username: 'anumitha', batch: '2022-2026', dept: 'CSE', cgpa: 8.02, skills: 12, hackathons: 3, hackathon_prize: 30000, leetcode_solved: 150, leetcode_rating: 1488, skillrack_score: 870, aws_certified: false, lingua_certified: true, video_url: 'https://youtube.com', is_verified: true },
  { id: '4', name: 'Sneha M', username: 'sneha', batch: '2022-2026', dept: 'CSE', cgpa: 8.5, skills: 15, hackathons: 4, hackathon_prize: 45000, leetcode_solved: 210, leetcode_rating: 1620, skillrack_score: 895, aws_certified: true, lingua_certified: true, video_url: '', is_verified: true },
  { id: '5', name: 'Rahul Kumar', username: 'rahul', batch: '2023-2027', dept: 'IT', cgpa: 7.8, skills: 8, hackathons: 2, hackathon_prize: 10000, leetcode_solved: 95, leetcode_rating: 1320, skillrack_score: 780, aws_certified: false, lingua_certified: false, video_url: '', is_verified: false },
  { id: '6', name: 'Arjun V', username: 'arjun', batch: '2023-2027', dept: 'ECE', cgpa: 7.2, skills: 6, hackathons: 1, hackathon_prize: 5000, leetcode_solved: 60, leetcode_rating: 1180, skillrack_score: 720, aws_certified: false, lingua_certified: false, video_url: '', is_verified: false },
  { id: '7', name: 'Divya K', username: 'divya', batch: '2021-2025', dept: 'IT', cgpa: 8.3, skills: 11, hackathons: 3, hackathon_prize: 25000, leetcode_solved: 190, leetcode_rating: 1580, skillrack_score: 860, aws_certified: true, lingua_certified: false, video_url: 'https://youtube.com', is_verified: true },
  { id: '8', name: 'Karthik S', username: 'karthik', batch: '2022-2026', dept: 'CSE', cgpa: 7.9, skills: 9, hackathons: 2, hackathon_prize: 15000, leetcode_solved: 130, leetcode_rating: 1410, skillrack_score: 810, aws_certified: false, lingua_certified: true, video_url: '', is_verified: false },
]

type SortKey = 'overall' | 'cgpa' | 'leetcode' | 'skillrack' | 'hackathon_prize' | 'skills'

const SORT_OPTIONS: { key: SortKey; label: string; emoji: string }[] = [
  { key: 'overall', label: 'Overall Rank', emoji: '🏆' },
  { key: 'cgpa', label: 'CGPA', emoji: '🎓' },
  { key: 'leetcode', label: 'LeetCode', emoji: '💻' },
  { key: 'skillrack', label: 'SkillRack', emoji: '📊' },
  { key: 'hackathon_prize', label: 'Hackathon Prize', emoji: '🥇' },
  { key: 'skills', label: 'Skills Count', emoji: '⚡' },
]

function overallScore(s: typeof students[0]) {
  return (
    s.cgpa * 10 +
    s.leetcode_solved * 0.1 +
    s.skillrack_score * 0.05 +
    s.hackathon_prize * 0.0001 +
    s.skills * 2 +
    (s.aws_certified ? 10 : 0) +
    (s.lingua_certified ? 5 : 0)
  )
}

const RANK_STYLES = [
  'bg-gradient-to-r from-yellow-400 to-amber-500 text-white',
  'bg-gradient-to-r from-slate-400 to-slate-500 text-white',
  'bg-gradient-to-r from-amber-600 to-amber-700 text-white',
]

export default function LeaderboardPage() {
  const [sortBy, setSortBy] = useState<SortKey>('overall')
  const [batch, setBatch] = useState('All')
  const [dept, setDept] = useState('All')

  const filtered = students
    .filter((s) => (batch === 'All' || s.batch === batch) && (dept === 'All' || s.dept === dept))
    .sort((a, b) => {
      if (sortBy === 'overall') return overallScore(b) - overallScore(a)
      if (sortBy === 'cgpa') return b.cgpa - a.cgpa
      if (sortBy === 'leetcode') return b.leetcode_rating - a.leetcode_rating
      if (sortBy === 'skillrack') return b.skillrack_score - a.skillrack_score
      if (sortBy === 'hackathon_prize') return b.hackathon_prize - a.hackathon_prize
      if (sortBy === 'skills') return b.skills - a.skills
      return 0
    })

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="h-6 w-6 text-amber-500" /> Leaderboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">Rank students across multiple performance metrics</p>
        </div>
      </div>

      {/* Sort tabs */}
      <div className="flex flex-wrap gap-2">
        {SORT_OPTIONS.map(({ key, label, emoji }) => (
          <button key={key} onClick={() => setSortBy(key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              sortBy === key
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-purple-300'
            }`}>
            <span>{emoji}</span> {label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Batch</label>
          <select value={batch} onChange={(e) => setBatch(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="All">All Batches</option>
            {BATCHES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Dept</label>
          <select value={dept} onChange={(e) => setDept(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="All">All Departments</option>
            <option>CSE</option>
            <option>IT</option>
            <option>ECE</option>
            <option>EEE</option>
            <option>MECH</option>
          </select>
        </div>
        <div className="ml-auto text-xs text-slate-400 self-center">{filtered.length} students</div>
      </div>

      {/* Top 3 podium */}
      {filtered.length >= 3 && (
        <div className="grid grid-cols-3 gap-4">
          {[filtered[1], filtered[0], filtered[2]].map((s, podiumIdx) => {
            const rank = podiumIdx === 0 ? 2 : podiumIdx === 1 ? 1 : 3
            const heights = ['h-28', 'h-36', 'h-24']
            return (
              <div key={s.id} className={`bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col items-center justify-end ${heights[podiumIdx]}`}>
                {rank === 1 && <Crown className="h-5 w-5 text-amber-500 mb-1" />}
                {rank === 2 && <Medal className="h-5 w-5 text-slate-400 mb-1" />}
                {rank === 3 && <Medal className="h-5 w-5 text-amber-700 mb-1" />}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 ${RANK_STYLES[rank - 1]}`}>
                  #{rank}
                </div>
                <p className="text-sm font-bold text-slate-800 text-center">{s.name}</p>
                <p className="text-xs text-slate-400">{s.batch}</p>
              </div>
            )
          })}
        </div>
      )}

      {/* Full leaderboard table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-5 py-3 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wide">
          <div className="col-span-1">Rank</div>
          <div className="col-span-3">Student</div>
          <div className="col-span-1 text-center">CGPA</div>
          <div className="col-span-1 text-center">LeetCode</div>
          <div className="col-span-1 text-center">SkillRack</div>
          <div className="col-span-1 text-center">Prize</div>
          <div className="col-span-1 text-center">Skills</div>
          <div className="col-span-1 text-center">Certs</div>
          <div className="col-span-1 text-center">Video</div>
          <div className="col-span-1 text-center">Status</div>
        </div>

        {filtered.map((s, i) => (
          <div key={s.id}
            className={`grid grid-cols-12 gap-2 px-5 py-3.5 border-b border-slate-100 items-center hover:bg-slate-50 transition-colors ${i < 3 ? 'bg-amber-50/30' : ''}`}>
            {/* Rank */}
            <div className="col-span-1">
              {i < 3
                ? <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${RANK_STYLES[i]}`}>#{i + 1}</span>
                : <span className="text-sm font-bold text-slate-400">#{i + 1}</span>
              }
            </div>

            {/* Student */}
            <div className="col-span-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                {s.name[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{s.name}</p>
                <p className="text-xs text-slate-400">{s.batch} · {s.dept}</p>
              </div>
            </div>

            {/* CGPA */}
            <div className="col-span-1 text-center">
              <span className={`text-sm font-bold ${sortBy === 'cgpa' ? 'text-purple-600' : 'text-slate-700'}`}>{s.cgpa}</span>
            </div>

            {/* LeetCode */}
            <div className="col-span-1 text-center">
              <p className={`text-sm font-bold ${sortBy === 'leetcode' ? 'text-purple-600' : 'text-slate-700'}`}>{s.leetcode_rating}</p>
              <p className="text-xs text-slate-400">{s.leetcode_solved} solved</p>
            </div>

            {/* SkillRack */}
            <div className="col-span-1 text-center">
              <span className={`text-sm font-bold ${sortBy === 'skillrack' ? 'text-purple-600' : 'text-slate-700'}`}>{s.skillrack_score}</span>
            </div>

            {/* Hackathon Prize */}
            <div className="col-span-1 text-center">
              <span className={`text-sm font-bold ${sortBy === 'hackathon_prize' ? 'text-purple-600' : 'text-slate-700'}`}>
                {s.hackathon_prize > 0 ? `₹${(s.hackathon_prize / 1000).toFixed(0)}K` : '—'}
              </span>
            </div>

            {/* Skills */}
            <div className="col-span-1 text-center">
              <span className={`text-sm font-bold ${sortBy === 'skills' ? 'text-purple-600' : 'text-slate-700'}`}>{s.skills}</span>
            </div>

            {/* Certs */}
            <div className="col-span-1 text-center flex items-center justify-center gap-1">
              {s.aws_certified && <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded font-medium">AWS</span>}
              {s.lingua_certified && <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium">LG</span>}
              {!s.aws_certified && !s.lingua_certified && <span className="text-xs text-slate-300">—</span>}
            </div>

            {/* Video */}
            <div className="col-span-1 text-center">
              {s.video_url
                ? <a href={s.video_url} target="_blank" rel="noopener noreferrer"
                    className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded font-medium hover:bg-red-100 transition-colors">▶ View</a>
                : <span className="text-xs text-slate-300">—</span>
              }
            </div>

            {/* Status */}
            <div className="col-span-1 text-center">
              {s.is_verified
                ? <CheckCircle2 className="h-4 w-4 text-emerald-500 mx-auto" />
                : <span className="text-xs text-slate-300">—</span>
              }
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
