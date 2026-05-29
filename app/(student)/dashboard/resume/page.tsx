import { ResumeBuilder } from '@/components/resume/resume-builder'
import { SectionHeader } from '@/components/shared/section-header'

const mockProfile = {
  id: '1', username: 'student', full_name: 'Your Name',
  email: 'you@example.com', avatar_url: null, bio: null,
  phone: null, linkedin_url: null, github_url: null,
  cgpa: null, college: null, department: null, graduation_year: null,
  role: 'student' as const, profile_completeness: 0,
  is_verified: false, created_at: '', updated_at: '',
}

export default function ResumePage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        title="Resume Generator"
        description="Auto-built from your profile. Add education and experience, then export as PDF."
      />
      <ResumeBuilder
        profile={mockProfile}
        education={[]}
        experience={[]}
        skills={[]}
        projects={[]}
        achievements={[]}
        certificates={[]}
      />
    </div>
  )
}
