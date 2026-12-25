import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ViewTransition } from 'react'
import type { Project } from '@/lib/projects-schema'
import { ToolRow } from '@/ui/brand'
import { Sheet } from './sheet'

export function ProjectCard({ project }: { project: Project }) {
  const live = project.links.some((l) => !l.href.includes('github.com'))
  return (
    <li className="card cover-link relative flex flex-col">
      <ViewTransition name={`cover-${project.slug}`} share={{ cover: 'morph', default: 'none' }} default="none"><Sheet slug={project.slug} /></ViewTransition>
      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-3">
        <h3 className="flex items-center justify-between gap-3">
          <Link href={`/projects/${project.slug}`} transitionTypes={['cover']} className="card-link text-17 font-semibold after:absolute after:inset-0 after:rounded-[16px]">{project.name}</Link>
          <span className="nums flex items-center gap-2 text-13 text-faint">{live && <span className="inline-flex items-center gap-1.5 rounded-md bg-live/12 px-1.5 py-0.5 text-live"><span className="size-1.5 rounded-full bg-live" aria-hidden="true" />Live</span>}{project.year}</span>
        </h3>
        <p className="mt-1 mb-4 text-15 text-soft">{project.line}</p>
        <div className="mt-auto flex items-center justify-between gap-3"><ToolRow names={project.tools.slice(0, 6)} /><ArrowUpRight size={17} aria-hidden="true" className="arrow shrink-0 text-faint" /></div>
      </div>
    </li>
  )
}
