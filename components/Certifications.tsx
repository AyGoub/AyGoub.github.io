'use client'

import { FocusEvent, PointerEvent, useEffect, useState } from 'react'
import { CheckCircle, Download, ExternalLink } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import { SectionHeader, Tag } from '@/components/term'
import CertPreview, { PreviewState } from '@/components/CertPreview'
import { certifications, Certification } from '@/data/certifications'

const Certifications = () => {
  const { t } = useLanguage()

  // Skill tags are stored in English; use the translation when there is one
  const skillLabel = (skill: string) => {
    const key = `certSkills.${skill}`
    const v = t(key)
    return v === key ? skill : v
  }

  const completed = certifications.filter(c => c.status === 'completed').length

  const [hovered, setHovered] = useState<PreviewState | null>(null)

  // Mouse only: on touch screens the "View PDF" button stays the way in.
  const showAtPointer = (cert: Certification, e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !cert.preview) return
    setHovered({ src: cert.preview, name: cert.name, x: e.clientX, y: e.clientY })
  }

  // Keyboard users get the preview next to the focused button.
  const showAtFocus = (cert: Certification, e: FocusEvent<HTMLElement>) => {
    if (!cert.preview || !e.target.matches(':focus-visible')) return
    const box = e.target.getBoundingClientRect()
    setHovered({ src: cert.preview, name: cert.name, x: box.left - 460, y: box.top })
  }

  const hide = () => setHovered(null)

  // The page moves under a still pointer: drop the preview on scroll.
  useEffect(() => {
    const onScroll = () => setHovered(null)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="certifications" className="py-20 bg-dark-800/40 border-t border-dark-700">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader cmd="ls -l ~/certs" title={t('certifications.title')} lead={t('certifications.subtitle')} />

          <p className="font-mono text-sm text-dark-400 mb-3">
            total {certifications.length} · <span className="text-primary-400">{completed} {t('ui.certsCompleted')}</span> · TryHackMe Top 2%
          </p>

          <ul className="rounded-lg border border-dark-700 divide-y divide-dark-700 bg-dark-900/60">
            {certifications.map(cert => (
              <li
                key={cert.id}
                onPointerMove={e => showAtPointer(cert, e)}
                onPointerLeave={hide}
                onFocus={e => showAtFocus(cert, e)}
                onBlur={hide}
                className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] gap-3 md:gap-6 items-center p-4 hover:bg-dark-800/60 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <CheckCircle className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h3 className="font-mono font-bold text-white">{cert.name}</h3>
                    <p className="text-sm text-dark-400">
                      {cert.issuer} · {cert.date} · {t(`certifications.status.${cert.status}`)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map(skill => (
                    <Tag key={skill}>{skillLabel(skill)}</Tag>
                  ))}
                </div>
                {cert.credential && (
                  <div className="flex gap-2">
                    <a href={cert.credential} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-1.5 text-sm">
                      <ExternalLink className="w-4 h-4" /> {t('certifications.viewPdf')}
                    </a>
                    <a href={cert.credential} download className="btn-ghost !px-3 !py-1.5 text-sm" aria-label={t('certifications.download')}>
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {hovered && <CertPreview {...hovered} />}
    </section>
  )
}

export default Certifications
