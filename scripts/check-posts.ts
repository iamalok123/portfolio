// Checks every post, or the ones named: npm run post:check -- my-post
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { checkPost } from '../lib/post-format.ts'

const named = process.argv.slice(2).map((n) => `${n.replace(/^.*[\\/]/, '').replace(/\.md$/, '')}.md`)
const files = named.length ? named : readdirSync('content/posts').filter((f) => f.endsWith('.md'))
const missing = files.filter((f) => !existsSync(`content/posts/${f}`))
const wrong = [...missing.map((f) => `${f}  there is no such post in content/posts`), ...files.filter((f) => !missing.includes(f)).flatMap((f) => checkPost(f.slice(0, -3), readFileSync(`content/posts/${f}`, 'utf8'), (p) => existsSync(`public${p}`)))]
console.log(wrong.length ? wrong.join('\n') : `${files.length} posts, all in the right format`)
process.exit(wrong.length ? 1 : 0)
