import { Mail, Linkedin, Github } from 'lucide-react'
import type { Profile } from '@/lib/types'

export function ContactSection({ profile }: { profile: Profile }) {
  return (
    <section className="py-20 px-6 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-4xl font-bold">Get In Touch</h2>
        <p className="text-gray-400 text-lg">
          Feel free to reach out for collaborations or just a friendly chat
        </p>
        
        <div className="flex items-center justify-center gap-6 pt-6">
          {profile.email && (
            <a href={`mailto:${profile.email}`} 
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              <Mail className="h-5 w-5" />
              <span>Email Me</span>
            </a>
          )}
          {profile.linkedin_url && (
            <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              <Linkedin className="h-6 w-6" />
            </a>
          )}
          {profile.github_url && (
            <a href={profile.github_url} target="_blank" rel="noopener noreferrer"
              className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              <Github className="h-6 w-6" />
            </a>
          )}
        </div>

        <p className="text-gray-500 text-sm pt-8">
          © {new Date().getFullYear()} {profile.full_name ?? profile.username}. Built with SkillShowcase.
        </p>
      </div>
    </section>
  )
}
