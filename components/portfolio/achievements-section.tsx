import { Trophy } from 'lucide-react'
import type { Achievement } from '@/lib/types'

export function AchievementsSection({ achievements }: { achievements: Achievement[] }) {
  if (achievements.length === 0) return null

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Achievements</h2>
        <div className="space-y-6">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="flex gap-4 items-start">
              <div className="shrink-0 w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <Trophy className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{achievement.title}</h3>
                {achievement.description && (
                  <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                )}
                {achievement.date && (
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(achievement.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
