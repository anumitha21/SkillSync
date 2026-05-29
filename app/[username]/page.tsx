import { notFound } from 'next/navigation'
import { getPublicPortfolio } from '@/lib/actions/portfolio'
import { PortfolioHero } from '@/components/portfolio/portfolio-hero'
import { SkillsSection } from '@/components/portfolio/skills-section'
import { ProjectsSection } from '@/components/portfolio/projects-section'
import { AchievementsSection } from '@/components/portfolio/achievements-section'
import { CertificatesSection } from '@/components/portfolio/certificates-section'
import { ContactSection } from '@/components/portfolio/contact-section'

interface Props {
  params: Promise<{ username: string }>
}

export default async function PortfolioPage({ params }: Props) {
  const { username } = await params
  const data = await getPublicPortfolio(username)

  if (!data) notFound()

  return (
    <div className="min-h-screen">
      <PortfolioHero profile={data.profile} />
      {data.skills.length > 0 && <SkillsSection skills={data.skills} />}
      {data.projects.length > 0 && <ProjectsSection projects={data.projects} />}
      {data.achievements.length > 0 && <AchievementsSection achievements={data.achievements} />}
      {data.certificates.length > 0 && <CertificatesSection certificates={data.certificates} />}
      <ContactSection profile={data.profile} />
    </div>
  )
}
