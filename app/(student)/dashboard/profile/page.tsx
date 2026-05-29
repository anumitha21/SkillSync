'use client'

import { useState } from 'react'

const BATCHES = ['2021-2025', '2022-2026', '2023-2027', '2024-2028', '2020-2024', '2019-2023', '2018-2022', '2017-2021', '2016-2020']

export default function ProfilePage() {
  const [saved, setSaved] = useState(false)

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-8 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Edit Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Keep your profile up to date to improve discoverability</p>
      </div>

      <form onSubmit={handleSave} className="space-y-5">

        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <p className="text-sm font-bold text-slate-700">Basic Information</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Full Name</label>
              <input defaultValue="Anumitha R" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Phone</label>
              <input defaultValue="+91 9876543210" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold text-slate-500">Bio</label>
              <textarea defaultValue="AI/ML Engineer passionate about LLMs, multi-agent systems and building production-ready AI applications." rows={3}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
            </div>
          </div>
        </div>

        {/* Academic Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <p className="text-sm font-bold text-slate-700">Academic Information</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">College / University</label>
              <input defaultValue="MIT" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Department</label>
              <select defaultValue="CSE" className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>CSE</option><option>IT</option><option>ECE</option><option>EEE</option><option>MECH</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Training Batch</label>
              <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                {BATCHES.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">CGPA</label>
              <input defaultValue="8.02" type="number" step="0.01" min="0" max="10"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* Competitive Programming */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <p className="text-sm font-bold text-slate-700">Competitive Programming</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">LeetCode — Problems Solved</label>
              <input defaultValue="150" type="number"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">LeetCode — Max Rating</label>
              <input defaultValue="1488" type="number"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">SkillRack — Assessment Score</label>
              <input defaultValue="870" type="number"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">LeetCode Profile URL</label>
              <input defaultValue="https://leetcode.com/anumitha" placeholder="https://leetcode.com/username"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <p className="text-sm font-bold text-slate-700">Mandatory Certifications</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-orange-300 transition-colors">
              <input type="checkbox" className="w-4 h-4 accent-orange-500" />
              <div>
                <p className="text-sm font-semibold text-slate-700">AWS Certified</p>
                <p className="text-xs text-slate-400">Amazon Web Services certification</p>
              </div>
              <span className="ml-auto text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-medium">AWS</span>
            </label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-blue-300 transition-colors">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-blue-500" />
              <div>
                <p className="text-sm font-semibold text-slate-700">LinguaSkills Certified</p>
                <p className="text-xs text-slate-400">Language proficiency certification</p>
              </div>
              <span className="ml-auto text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-medium">LG</span>
            </label>
          </div>
        </div>

        {/* Social & Video */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <p className="text-sm font-bold text-slate-700">Social Links & Intro Video</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">LinkedIn URL</label>
              <input defaultValue="https://linkedin.com/in/anumitha" placeholder="https://linkedin.com/in/username"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">GitHub URL</label>
              <input defaultValue="https://github.com/anumitha" placeholder="https://github.com/username"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold text-slate-500">Short Intro Video URL</label>
              <input defaultValue="https://youtube.com/watch?v=abc123" placeholder="YouTube / Drive link to your 1-2 min intro video"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <p className="text-xs text-slate-400">A short 1-2 minute video introducing yourself helps recruiters know you better</p>
            </div>
          </div>
        </div>

        <button type="submit"
          className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            saved ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}>
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
