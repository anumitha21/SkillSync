import Image from 'next/image'
import { Github, ExternalLink } from 'lucide-react'
import type { Project } from '@/lib/types'

export function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              {project.thumbnail_url && (
                <div className="relative h-48 w-full bg-gray-200">
                  <Image src={project.thumbnail_url} alt={project.title} fill className="object-cover" />
                </div>
              )}
              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                {project.description && (
                  <p className="text-sm text-gray-600 line-clamp-3">{project.description}</p>
                )}
                {project.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tech_stack.map((tech) => (
                      <span key={tech} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 pt-2">
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900">
                      <Github className="h-4 w-4" /> Code
                    </a>
                  )}
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800">
                      <ExternalLink className="h-4 w-4" /> Live
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
