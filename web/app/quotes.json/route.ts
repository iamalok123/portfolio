import { quotes } from '@/content/quotes'

export const dynamic = 'force-static'
export const GET = () => Response.json(quotes)
