export type UserRole = 'student' | 'admin'
export type ProficiencyLevel = 'beginner' | 'intermediate' | 'advanced'
export type AchievementType = 'hackathon' | 'award' | 'publication' | 'other'

export interface Profile {
  id: string
  username: string
  full_name: string | null
  email: string
  avatar_url: string | null
  bio: string | null
  phone: string | null
  linkedin_url: string | null
  github_url: string | null
  cgpa: number | null
  college: string | null
  department: string | null
  graduation_year: number | null
  role: UserRole
  profile_completeness: number
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface Skill {
  id: string
  user_id: string
  name: string
  category: string | null
  proficiency: ProficiencyLevel
  created_at: string
}

export interface Project {
  id: string
  user_id: string
  title: string
  description: string | null
  tech_stack: string[]
  github_url: string | null
  live_url: string | null
  thumbnail_url: string | null
  is_approved: boolean
  created_at: string
}

export interface Certificate {
  id: string
  user_id: string
  title: string
  issuer: string | null
  issue_date: string | null
  expiry_date: string | null
  credential_url: string | null
  file_url: string | null
  is_approved: boolean
  created_at: string
}

export interface Achievement {
  id: string
  user_id: string
  title: string
  description: string | null
  date: string | null
  type: AchievementType
  proof_url: string | null
  is_approved: boolean
  created_at: string
}

export interface Education {
  id: string
  user_id: string
  institution: string
  degree: string | null
  field_of_study: string | null
  start_year: number | null
  end_year: number | null
  cgpa: number | null
}

export interface Experience {
  id: string
  user_id: string
  company: string
  role: string
  description: string | null
  start_date: string | null
  end_date: string | null
  is_current: boolean
}

export interface ResumeData {
  id: string
  user_id: string
  snapshot: ResumeSnapshot | null
  last_generated: string
}

export interface ResumeSnapshot {
  profile: Pick<Profile, 'full_name' | 'email' | 'phone' | 'linkedin_url' | 'github_url'>
  education: Education[]
  experience: Experience[]
  skills: Skill[]
  projects: Project[]
  achievements: Achievement[]
  certificates: Certificate[]
}

// Supabase DB helper type
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']

export interface Database {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> }
      skills: { Row: Skill; Insert: Partial<Skill>; Update: Partial<Skill> }
      projects: { Row: Project; Insert: Partial<Project>; Update: Partial<Project> }
      certificates: { Row: Certificate; Insert: Partial<Certificate>; Update: Partial<Certificate> }
      achievements: { Row: Achievement; Insert: Partial<Achievement>; Update: Partial<Achievement> }
      education: { Row: Education; Insert: Partial<Education>; Update: Partial<Education> }
      experience: { Row: Experience; Insert: Partial<Experience>; Update: Partial<Experience> }
      resume_data: { Row: ResumeData; Insert: Partial<ResumeData>; Update: Partial<ResumeData> }
    }
  }
}
