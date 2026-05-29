import Image from 'next/image'
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react'
import type { Profile } from '@/lib/types'

export function PortfolioHero({ profile }: { profile: Profile }) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6 py-20">
      <div className="max-w-4xl w-full text-center space-y-6">
        {profile.avatar_url && (
          <div className="flex justify-center mb-6">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <Image src={profile.avatar_url} alt={profile.full_name ?? profile.username} fill className="object-cover" />
            </div>
          </div>
        )}

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
          {profile.full_name ?? profile.username}
        </h1>

        {profile.bio && (
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">{profile.bio}</p>
        )}

        {(profile.college || profile.department) && (
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <MapPin className="h-4 w-4" />
            <span>{profile.college}{profile.department ? ` • ${profile.department}` : ''}</span>
          </div>
        )}

        <div className="flex items-center justify-center gap-4 pt-4">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
              <Mail className="h-5 w-5 text-gray-700" />
            </a>
          )}
          {profile.linkedin_url && (
            <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
              <Linkedin className="h-5 w-5 text-blue-600" />
            </a>
          )}
          {profile.github_url && (
            <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
              <Github className="h-5 w-5 text-gray-900" />
            </a>
          )}
        </div>

        {profile.is_verified && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
            <span>✓</span> Verified Profile
          </div>
        )}
      </div>
    </section>
  )
}
