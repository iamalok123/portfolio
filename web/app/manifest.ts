import type { MetadataRoute } from 'next'
import { profile } from '@/content/profile'
export default function manifest(): MetadataRoute.Manifest {
  return { name: profile.name, short_name: 'Alok', description: profile.description, start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#ffffff', icons: [{ src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' }] }
}
