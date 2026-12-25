import { profile } from '@/content/profile'
import { shareImage } from '@/lib/og'
export { size } from '@/lib/og'
export const alt = `${profile.name}, ${profile.role.toLowerCase()}`
export const contentType = 'image/png'
export default function Image() { return shareImage(profile.name, 'Building AI products end to end', true) }
