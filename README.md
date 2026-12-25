# Alok Hotta: portfolio

**Live:** [www.alokhotta.site](https://www.alokhotta.site)

My projects, blog, résumé and a small lab of working demos, built with Next.js 16, React 19, TypeScript and Tailwind CSS 4. Every page is static; only the contact form and post views use a server.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Before pushing: `npm run lint && npm run typecheck && npm test && npm run build`.

## Change the content

| To change | Edit |
| --- | --- |
| Email, headline, links, "open to work" line | `content/profile.ts` |
| Jobs, hackathons, education | `content/work.ts` |
| Projects and case studies | `content/projects.ts` |
| Tools you use | `content/stack.ts` |
| A blog post | copy `content/posts/post-template.md`, then `npm run post:check`. `WRITING.md` explains every block, for people and AI agents |
| Cover pictures | words in `content/covers.ts` for projects and at the top of the `.md` file for posts, drawing in `modules/covers/art.tsx` |
| Books | `content/books.ts` |
| Laptop, editor, terminal (`/uses`) | `content/uses.ts` |
| Films, languages, hobbies (`/life`) | `content/life.ts`. Each part is hidden until something is there |
| Kind words on the home page | `content/words.ts`. Hidden until there is one |
| Quotes (a new random one every 10 hours, by itself) | `content/quotes.ts` |
| Lab demos | `content/lab.ts` lists them, `modules/demos/` holds them |
| Explained solutions | `content/solutions.ts`, then `npm run test:solutions` (needs `g++`) |
| Résumé PDF | it is made from `/resume`: with the site running, `npm run resume:pdf` |
| Pets (a random one each visit) | `modules/pet/pets.ts`, pictures and credits in `public/pets/` |
| Footer | `ui/footer.tsx`; what rises at the bottom is in `modules/world` (colours, tilt and speed), its maps are drawn by `scripts/worlds.py` |
| Lab sliders and switches | `ui/glass-controls.tsx` (liquid glass, with plain ones where it can’t run) |
| Contact page | `app/contact/page.tsx`; the form is in `modules/contact`, its liquid glass in `modules/contact/glass.tsx`, tints in `app/globals.css` (`--contact-tint`) |
| Hero picture | `scripts/make-art.mjs` |

The build stops with a message if something is missing or misspelled.

LeetCode, GitHub and GeeksforGeeks numbers refresh daily. If a site is down, the last saved numbers in `content/stats.json` are used; `npm run stats` updates that file.

## Where things live

`app/` pages · `modules/` one folder per feature, which never import each other · `ui/` shared pieces · `lib/` logic · `content/` words and data

## Security

- `lib/guard.ts` protects the three addresses that write (contact, reads, useful): only this site's pages may post, bodies are capped, and visits are limited per connection and per day, even when the database is down.
- `next.config.ts` holds the content policy. A new outside service (video, analytics, fonts) must be added there or the browser blocks it.
- `.npmrc` uses the official npm registry. Run `npm audit` and `npm audit signatures` now and then.

## Deployment

Vercel builds this repository on every push to `main`. The project's Root Directory must be empty (the top of the repository); `vercel.json` sets the framework.

The contact form and view counts need the variables in `.env.example`, set in the Vercel project. Without them the form asks people to email instead, and view counts stay hidden.

The previous Vite site and its Express API are kept in git under the tag `old-site`.
