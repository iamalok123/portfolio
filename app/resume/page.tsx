import { Download, SquareArrowOutUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { profile } from '@/content/profile'
import sheet from '@/content/resume.webp'
import { PageHead } from '@/ui/section'

export const metadata: Metadata = { title: 'Résumé', description: `${profile.name}: skills, projects, achievements and education on one page.`, alternates: { canonical: '/resume' } }

const pdf = '/alok-hotta-resume.pdf'

export default function Resume() {
  return (
    <div className="column">
      <div className="no-print"><PageHead title="Résumé">View and download my professional résumé.</PageHead><hr className="mb-8 border-rule" /></div>
      <div className="resume-frame">
        <div className="no-print flex justify-end py-2">
          <a href={pdf} download aria-label="Download the PDF" title="Download the PDF" className="resume-tool"><Download size={18} aria-hidden="true" /></a>
          <a href={pdf} target="_blank" rel="noopener" aria-label="Open the PDF in a new tab" title="Open the PDF in a new tab" className="resume-tool"><SquareArrowOutUpRight size={18} aria-hidden="true" /></a>
        </div>
        <a href={pdf} target="_blank" rel="noopener" className="block"><Image src={sheet} unoptimized priority alt={`Résumé of ${profile.name}. Opens the PDF, where the text and links work.`} className="block h-auto w-full" /></a>
      </div>
    </div>
  )
}
