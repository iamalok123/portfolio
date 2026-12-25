import { z } from 'zod'

const url = z.url({ protocol: /^https$/ })
export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  year: z.string().regex(/^20\d\d$/),
  role: z.string(),
  team: z.string(),
  line: z.string().max(130),
  summary: z.string(),
  pop: z.string().regex(/^#[0-9A-F]{6}$/i),
  proof: z.string().max(48),
  tools: z.array(z.string()).min(2),
  links: z.array(z.object({ label: z.string(), href: url })).min(1),
  problem: z.array(z.string()).min(1),
  broke: z.object({ title: z.string(), body: z.array(z.string()).min(1) }).optional(),
  steps: z.array(z.object({ title: z.string(), body: z.string() })).min(3),
  decisions: z.array(z.object({ choice: z.string(), instead: z.string(), why: z.string(), cost: z.string() })).default([]),
  evidence: z.array(z.object({ text: z.string(), href: url })).default([]),
  next: z.array(z.string()).default([]),
  demo: z.enum(['parser', 'ranking', 'scoring', 'retry', 'queue']).optional(),
})
export type Project = z.infer<typeof projectSchema>
export type ProjectInput = z.input<typeof projectSchema>
