import type { Education, Experience, Skill, Project, Achievement, Certificate, Profile } from '@/lib/types'
import { Mail, Phone, Linkedin, Github } from 'lucide-react'

interface ResumePreviewProps {
  profile: Profile
  education: Education[]
  experience: Experience[]
  skills: Skill[]
  projects: Project[]
  achievements: Achievement[]
  certificates: Certificate[]
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-900">{title}</h2>
        <div className="flex-1 h-[1px] bg-gray-900" />
      </div>
      {children}
    </div>
  )
}

function formatDate(dateStr: string | null | undefined) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export function ResumePreview({
  profile,
  education,
  experience,
  skills,
  projects,
  achievements,
  certificates,
}: ResumePreviewProps) {
  // Group skills by category
  const skillsByCategory = skills.reduce<Record<string, string[]>>((acc, skill) => {
    const cat = skill.category ?? 'Other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(skill.name)
    return acc
  }, {})

  return (
    <div
      id="resume-preview"
      className="bg-white text-gray-900"
      style={{
        width: '794px',
        minHeight: '1123px',
        padding: '48px 56px',
        fontFamily: 'Times New Roman, serif',
        fontSize: '10.5px',
        lineHeight: '1.4',
        boxSizing: 'border-box',
      }}
    >
      {/* ── HEADER ── */}
      <div className="text-center mb-4">
        <h1 className="text-[18px] font-bold tracking-[0.08em] uppercase text-gray-900 mb-1.5">
          {profile.full_name ?? profile.username}
        </h1>

        {/* Contact row */}
        <div className="flex items-center justify-center flex-wrap gap-x-3 text-[9px] text-gray-700">
          {profile.email && (
            <span className="flex items-center gap-1">
              <Mail size={9} /> {profile.email}
            </span>
          )}
          {profile.phone && (
            <span className="flex items-center gap-1">
              <Phone size={9} /> {profile.phone}
            </span>
          )}
          {profile.linkedin_url && (
            <span className="flex items-center gap-1">
              <Linkedin size={9} /> {profile.linkedin_url.replace('https://linkedin.com/in/', '')}
            </span>
          )}
          {profile.github_url && (
            <span className="flex items-center gap-1">
              <Github size={9} /> {profile.github_url.replace('https://github.com/', '')}
            </span>
          )}
        </div>
      </div>

      {/* ── EDUCATION ── */}
      {education.length > 0 && (
        <Section title="Education">
          {education.map((edu) => (
            <div key={edu.id} className="mb-2.5">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-[10.5px]">{edu.institution}</span>
                <span className="text-[9.5px] text-gray-600">
                  {edu.start_year} – {edu.end_year ?? 'Present'}
                </span>
              </div>
              <div className="flex justify-between items-baseline mt-0.5">
                <span className="text-[9.5px] italic text-gray-700">
                  {edu.degree}{edu.field_of_study ? ` in ${edu.field_of_study}` : ''}
                </span>
                {edu.cgpa && (
                  <span className="text-[9.5px] text-gray-700">CGPA: {edu.cgpa}</span>
                )}
              </div>
            </div>
          ))}
        </Section>
      )}

      {/* ── EXPERIENCE ── */}
      {experience.length > 0 && (
        <Section title="Experience">
          {experience.map((exp) => (
            <div key={exp.id} className="mb-2.5">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-[10.5px]">{exp.company}</span>
                <span className="text-[9.5px] text-gray-600">
                  {formatDate(exp.start_date)} – {exp.is_current ? 'Present' : formatDate(exp.end_date)}
                </span>
              </div>
              <p className="text-[9.5px] italic text-gray-700 mb-1">{exp.role}</p>
              {exp.description && (
                <ul className="list-disc list-inside space-y-0.5 ml-1">
                  {exp.description.split('\n').filter(Boolean).map((line, i) => (
                    <li key={i} className="text-[9.5px] text-gray-700 leading-snug">{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* ── PROJECTS ── */}
      {projects.length > 0 && (
        <Section title="Projects">
          {projects.map((proj) => (
            <div key={proj.id} className="mb-2.5">
              <div className="flex justify-between items-start">
                <span className="font-bold text-[10.5px]">{proj.title}</span>
                {proj.tech_stack.length > 0 && (
                  <span className="text-[9px] text-gray-600 italic shrink-0 ml-2">
                    {proj.tech_stack.join(' | ')}
                  </span>
                )}
              </div>
              {proj.description && (
                <ul className="list-disc list-inside space-y-0.5 mt-1 ml-1">
                  {proj.description.split('\n').filter(Boolean).map((line, i) => (
                    <li key={i} className="text-[9.5px] text-gray-700 leading-snug">{line}</li>
                  ))}
                </ul>
              )}
              {proj.tech_stack.length > 0 && (
                <p className="text-[9px] text-gray-600 mt-1">
                  <span className="font-semibold">Tech Stack:</span> {proj.tech_stack.join(' | ')}
                </p>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* ── SKILLS ── */}
      {skills.length > 0 && (
        <Section title="Technical Skills">
          <div className="space-y-1">
            {Object.entries(skillsByCategory).map(([cat, names]) => (
              <div key={cat} className="flex gap-1.5 text-[9.5px]">
                <span className="font-bold text-gray-900 shrink-0 min-w-[80px]">{cat}:</span>
                <span className="text-gray-700">{names.join(', ')}</span>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ── ACHIEVEMENTS ── */}
      {achievements.length > 0 && (
        <Section title="Achievements">
          {achievements.map((ach) => (
            <div key={ach.id} className="mb-1.5">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-[10.5px]">{ach.title}</span>
                {ach.date && (
                  <span className="text-[9.5px] text-gray-600 shrink-0">
                    {formatDate(ach.date)}
                  </span>
                )}
              </div>
              {ach.description && (
                <p className="text-[9.5px] text-gray-700 mt-0.5 leading-snug">{ach.description}</p>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* ── CERTIFICATIONS ── */}
      {certificates.length > 0 && (
        <Section title="Certifications">
          {certificates.map((cert) => (
            <div key={cert.id} className="flex justify-between items-baseline mb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[10.5px]">{cert.title}</span>
                {cert.issuer && (
                  <span className="text-[9.5px] text-gray-700">— {cert.issuer}</span>
                )}
              </div>
              {cert.issue_date && (
                <span className="text-[9.5px] text-gray-600 shrink-0">
                  {formatDate(cert.issue_date)}
                </span>
              )}
            </div>
          ))}
        </Section>
      )}
    </div>
  )
}
