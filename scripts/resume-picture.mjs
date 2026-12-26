// Draws the résumé PDF as the picture shown on /resume. Run it after replacing the PDF.
//   npm run resume      (needs pdftoppm, which comes with Poppler)
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'

const png = execFileSync('pdftoppm', ['-png', '-r', '220', '-f', '1', '-l', '1', 'public/alok-hotta-resume.pdf'], { maxBuffer: 64e6 })
const { width, height, size } = await sharp(png).webp({ quality: 88 }).toFile('content/resume.webp')
console.log(`Saved content/resume.webp, ${width} by ${height}, ${Math.round(size / 1024)} KB`)
