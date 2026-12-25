// Prints /resume to public/alok-hotta-resume.pdf with an installed Chrome, so the
// PDF always says the same as the page. Start the site first (npm start).
//   npm run resume:pdf
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p))
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.')

const profile = mkdtempSync(path.join(tmpdir(), 'resume-pdf-'))
const out = path.resolve('public/alok-hotta-resume.pdf')
try {
  execFileSync(chrome, ['--headless=new', '--disable-gpu', `--user-data-dir=${profile}`, '--no-pdf-header-footer', '--virtual-time-budget=8000', `--print-to-pdf=${out}`, process.argv[2] ?? 'http://localhost:3000/resume'], { stdio: 'ignore', timeout: 45_000 })
  console.log('Saved', out)
} finally { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }) }
