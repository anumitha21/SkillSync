import { Award } from 'lucide-react'
import type { Certificate } from '@/lib/types'

export function CertificatesSection({ certificates }: { certificates: Certificate[] }) {
  if (certificates.length === 0) return null

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-gray-900">{cert.title}</h3>
                  {cert.issuer && (
                    <p className="text-sm text-gray-600 mt-1">{cert.issuer}</p>
                  )}
                  {cert.issue_date && (
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(cert.issue_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </p>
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
