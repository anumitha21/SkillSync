'use client'

import { useState, useTransition } from 'react'
import { addCertificate, deleteCertificate } from '@/lib/actions/certificates'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ApprovalBadge } from '@/components/shared/approval-badge'
import { DeleteButton } from '@/components/shared/delete-button'
import { Award, ExternalLink, FileText } from 'lucide-react'
import type { Certificate } from '@/lib/types'

export function CertificatesManager({ initialCertificates }: { initialCertificates: Certificate[] }) {
  const [certs, setCerts] = useState(initialCertificates)
  const [showForm, setShowForm] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  async function handleAdd(formData: FormData) {
    startTransition(async () => {
      const result = await addCertificate(formData)
      if (result?.error) {
        setError(result.error)
      } else {
        setError(null)
        setShowForm(false)
      }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? 'outline' : 'default'}>
          {showForm ? 'Cancel' : '+ Add Certificate'}
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader><CardTitle className="text-base">New Certificate</CardTitle></CardHeader>
          <CardContent>
            <form action={handleAdd} className="space-y-4">
              <Input name="title" placeholder="Certificate title" required />
              <Input name="issuer" placeholder="Issuing organization (e.g. Coursera, AWS)" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium">Issue Date</label>
                  <Input name="issue_date" type="date" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Expiry Date (optional)</label>
                  <Input name="expiry_date" type="date" />
                </div>
              </div>
              <Input name="credential_url" placeholder="Credential URL (optional)" />
              <div className="space-y-1">
                <label className="text-sm font-medium">Upload Certificate (PDF/Image)</label>
                <input
                  name="file"
                  type="file"
                  accept=".pdf,image/*"
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border file:text-sm file:font-medium file:bg-background hover:file:bg-accent cursor-pointer"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving...' : 'Save Certificate'}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {certs.length === 0 ? (
        <p className="text-sm text-muted-foreground">No certificates added yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((cert) => (
            <Card key={cert.id}>
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary shrink-0" />
                    <h3 className="font-semibold">{cert.title}</h3>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <ApprovalBadge isApproved={cert.is_approved} />
                    <DeleteButton
                      onDelete={async () => {
                        const result = await deleteCertificate(cert.id)
                        if (!result?.error) setCerts((c) => c.filter((x) => x.id !== cert.id))
                        return result
                      }}
                    />
                  </div>
                </div>

                {cert.issuer && (
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                )}

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  {cert.issue_date && <span>Issued: {new Date(cert.issue_date).toLocaleDateString()}</span>}
                  {cert.expiry_date && <span>Expires: {new Date(cert.expiry_date).toLocaleDateString()}</span>}
                </div>

                <div className="flex gap-3">
                  {cert.credential_url && (
                    <a href={cert.credential_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                      <ExternalLink className="h-3 w-3" /> View Credential
                    </a>
                  )}
                  {cert.file_url && (
                    <a href={cert.file_url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                      <FileText className="h-3 w-3" /> View File
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
