---
{
  "title": "Designing a MERN Portfolio That Feels Like a Product",
  "summary": "What changes when you design a portfolio the way you would design a product.",
  "date": "2026-03-24",
  "tags": ["MERN", "Design", "Portfolio", "TypeScript"],
  "series": { "name": "How this site was built", "part": 2 },
  "cover": { "lead": "A portfolio that feels like", "name": "A Product", "accent": "Product", "pop": "#0B84D8" }
}
---

A developer portfolio should do more than list projects. It should behave like a focused product — fast, structured, accessible, and easy to explore. The difference between a portfolio that gets noticed and one that gets closed in five seconds isn't the number of projects. It's whether the product feels intentional.

I've gone through several full rebuilds of my own portfolio, and the version that finally felt right taught me more about product thinking than any side project I've built.

## Information Architecture

Before a single line of code, decide what the site needs to communicate and in what order.

The structure I landed on:

- **Hero** — positioning: who I am and what I do
- **About** — credibility: proof that I'm worth reading further
- **Projects** — evidence: concrete work that shows the skills I claimed
- **Skills** — scannability: a quick lookup layer for technical recruiters
- **Writing** — depth: shows how I think, not just what I've built
- **Contact** — conversion: a clear, low-friction way to reach me

Each section answers a different question. A recruiter in 30 seconds reads differently than an engineer in 5 minutes. The structure should work for both.

### What to Leave Out

Equally important: what not to include.

A "Services" section that implies you're a freelancer when you're looking for employment. A "Certifications" wall of generic badges. A hero section that says "I am a passionate developer" without saying anything specific.

Specificity is the actual differentiator. Generic text reads as noise.

---

## The Frontend Foundation

The technical choices matter, but restraint matters more.

**React + TypeScript** for the component layer — TypeScript catches the category of bugs that are most embarrassing to ship in a portfolio: undefined property access, bad prop types, wrong return types from API calls.

**Framer Motion** for animation — but with discipline. Motion should clarify the interface, not decorate it. An entry animation that runs once on a section is useful. A parallax effect that fires on every scroll event is usually motion for motion's sake.

**Route-level code splitting** — the blog post reader shouldn't load on the homepage. The project detail page shouldn't load until someone navigates to it.

### Typography System

Typography is the detail that separates a polished portfolio from a functional one. I use two font roles:

- **Display font** — headings, hero text. Should feel distinctive without being illegible.
- **Body font** — paragraphs, metadata, tags. Should be comfortable at small sizes.

| Role | Size | Weight | Usage |
|---|---|---|---|
| Hero | clamp(3rem, 8vw, 5.5rem) | 700 | One use per page |
| Section heading | clamp(2rem, 5vw, 3.5rem) | 700 | Section titles |
| Article h2 | clamp(1.8rem, 4vw, 2.5rem) | 700 | Blog section headings |
| Body | 1.08rem | 400 | All paragraph text |
| Tag / label | 0.75rem | 600 | Tags, dates, metadata |

Every size is a `clamp()` — it scales with viewport width without breakpoint hacks.

---

## The Backend Role

The backend should own dynamic content. The frontend should own the experience of rendering it.

The wrong mental model: put everything in JSON files in the frontend and skip the backend. This works at the beginning but breaks when you want search, filtering, or the ability to update a blog post without redeploying the frontend.

```ts
// Minimal but scalable backend structure
app.use('/api/blogs', blogRoutes)        // GET /, GET /:slug
app.use('/api/projects', projectRoutes)  // GET /
app.use('/api/contact', contactRoutes)   // POST /
```

### What Lives Where

| Content Type | Owner | Reason |
|---|---|---|
| Blog posts | Backend (seed) | Needs filtering, search, slug routing |
| Projects | Backend (seed) | Ordered, filterable, consistent source |
| Skills list | Frontend data file | Stable, never needs API queries |
| About text | Frontend data file | Personal copy, rarely changes |
| Contact form | Backend (POST) | Needs email delivery, validation |

The frontend fetches everything owned by the backend. Static identity information stays in frontend files until it genuinely needs a CMS.

---

## Content Ownership

One architectural decision matters more than most people realize: dynamic content should have exactly one source of truth.

If projects live in frontend mock files and also in a backend seed file, the UI starts lying. One page shows one version of the data, another page shows a different version. That's not just messy code — it creates a confusing editing workflow where you can never be sure which update actually matters.

### The Editing Workflow That Works

1. Edit content in `seed.ts`
2. Run `npm run seed` to update the database
3. Frontend fetches fresh data automatically

One file to edit. One command to run. No question about which version is correct.

> The backend owns content. The frontend owns experience. When this separation is clear, both sides of the codebase become simpler.

---

## Product Details That Make It Feel Finished

The difference between a portfolio that feels built and one that feels assembled is almost entirely in the micro-details.

**Consistent metadata.** Every project card shows the same fields in the same order. Tags are formatted consistently. Dates use the same locale format throughout.

**Loading states that look intentional.** A placeholder skeleton that matches the actual layout is significantly better than a spinner in the middle of the page.

**Empty states.** The blog page when filtered to a tag with no results should still look designed, not broken.

**Smooth scroll behavior.** Nav indicator updates to show which section is active. These are the kinds of details most people only notice when they're absent.

---

## Performance

A portfolio is often someone's first impression of how you build software. A slow portfolio sends a message.

- **Images are optimized** — WebP format, sized for the container they appear in.
- **Fonts load without flash** — System font fallback in CSS prevents layout shift.
- **API calls are deduplicated** — If the same data is needed in two places, fetch once.
- **Animations don't trigger layout** — Only `transform` and `opacity` are animated.

### Core Web Vitals

| Metric | What It Measures | Target |
|---|---|---|
| LCP | How fast the main content appears | Under 2.5s |
| CLS | How much content jumps around | Under 0.1 |
| INP | How fast the page responds to input | Under 200ms |

A portfolio that hits these targets doesn't just feel fast — it actually is fast. That correlates with lower bounce rates and more time spent reading your work.

---

## The Honest Test

The best portfolio is not the loudest one. It's not the one with the most animations or the most impressive hero effect.

It's the one that makes your work easy to trust.

A recruiter should find your strongest project in under 10 seconds. An engineer should understand what you actually built. A potential collaborator should feel they got a real sense of how you think.

If the portfolio achieves those three things, it's done its job.
