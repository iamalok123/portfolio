# alokhotta.site

The portfolio, built with Next.js 16. Every page is static; only the contact form and post views use a server.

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
| A blog post | add a `.md` file to `content/posts/` (copy the top of an existing one), then give it a cover |
| Cover pictures | words in `content/covers.ts`, drawing in `modules/covers/art.tsx` |
| Books | `content/books.ts` |
| Quotes (a new random one every 10 hours, by itself) | `content/quotes.ts` |
| Lab demos | `content/lab.ts` lists them, `modules/demos/` holds them |
| Explained solutions | `content/solutions.ts`, then `npm run test:solutions` (needs `g++`) |
| Résumé PDF | it is made from `/resume`: with the site running, `npm run resume:pdf` |
| Hero picture | `scripts/make-art.mjs` |

The build stops with a message if something is missing or misspelled.

LeetCode, GitHub and GeeksforGeeks numbers refresh daily. If a site is down, the last saved numbers in `content/stats.json` are used; `npm run stats` updates that file.

## Where things live

`app/` pages · `modules/` one folder per feature, which never import each other · `ui/` shared pieces · `lib/` logic · `content/` words and data

## Put it live on Vercel

1. In the project settings, set **Root Directory** to `web` and the framework to Next.js.
2. Add the variables from `.env.example`. Use the old backend's `MONGO_URI` so view counts carry over. Without the variables the form asks people to email instead.
3. Deploy a preview, send yourself a message with the form, then promote it.

To go back, set Root Directory to `frontend` again. Keep the old backend running until the new site has been live for a while.
