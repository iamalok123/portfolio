---
{
  "title": "Backend-First Content Architecture for a Portfolio",
  "summary": "Why content should have one owner, and what happens when it has two.",
  "date": "2026-01-28",
  "tags": ["Backend", "MongoDB", "API", "Architecture"],
  "series": { "name": "How this site was built", "part": 1 },
  "cover": { "lead": "Content needs one owner", "name": "Backend First", "accent": "First", "pop": "#3D5AFE" }
}
---

Most portfolios start as static data. A JSON file for projects. A few hardcoded blog posts in a component. That's fine for a weekend. But it becomes a problem the moment you want to update something, and you realize you're not sure where the data actually lives.

A backend-first architecture solves this. The backend owns the content. The frontend renders the experience. Nothing lives in two places at once.

## Why Static Data Creates Problems

The problem with static data isn't the format. It's the discipline.

When data lives in a frontend file, it tends to drift. You update the component, but not the file. You add a project to the seed, but forget the frontend mock. The UI starts lying — different pages reflect different versions of reality.

### What Duplicate Data Actually Costs

| Problem | What Breaks |
|---|---|
| Two sources of truth | You edit one and forget the other |
| No single edit workflow | You're never sure which update matters |
| Inconsistent UI | Different pages show different data |
| No API contract | Frontend logic becomes data logic |
| Hard to search/filter | Static data doesn't support query params |

> Choose one owner, and let every other layer fetch from it. The editing workflow becomes obvious and the UI stops lying.

---

## Seed Files as the Source of Truth

For a personal portfolio, a seed file is almost always the right starting point.

You don't need a CMS dashboard to manage ten blog posts and six projects. A TypeScript seed file gives you:

- **Version control** — every content change is a commit
- **Reviewable history** — you can see exactly what changed and when
- **Repeatable setup** — `npm run seed` rebuilds the database from scratch
- **Type safety** — TypeScript interfaces catch malformed content at compile time
- **No admin UI to build or maintain**

### When to Move to a CMS

A seed file is not forever. Migrate to a CMS when:

- You have non-technical collaborators who need to edit content
- You're publishing more than once a week and the seed workflow feels slow
- You need scheduled publishing or content staging
- You want media asset management beyond local image files

Until then, keep it simple. Complexity should earn its place.

---

## The API Shape That Works

The frontend shouldn't know how content is stored. It only needs stable fields returned in a predictable shape.

```ts
// The full API surface for content
GET  /api/blogs          // Returns: BlogSummary[]
GET  /api/blogs/:slug    // Returns: BlogPost (full content)
GET  /api/projects       // Returns: Project[]
POST /api/contact        // Body: { name, email, message }
```

The slug-based route matters. Slugs are stable URLs. A numeric ID is an implementation detail that leaks database internals into the public URL.

### The Shared TypeScript Contract

```ts
// Types shared between backend and frontend
export interface BlogSummary {
  title: string
  slug: string
  tags: string[]
  readTime: number
  publishedAt: string
  coverImage: string
}

export interface BlogPost extends BlogSummary {
  content: string  // Raw Markdown
}

export interface Project {
  title: string
  slug: string
  description: string
  techStack: string[]
  liveUrl?: string
  repoUrl?: string
  coverImage: string
  order: number
}
```

These types define the contract. The backend guarantees this shape. The frontend trusts it.

---

## What the Frontend Owns

Once the backend owns the content, the frontend's responsibilities become clear.

**The frontend owns the experience** — not the data.

| Frontend Responsibility | Backend Responsibility |
|---|---|
| Loading states | Data storage |
| Empty states | Query and filter logic |
| Rendering Markdown | Slug resolution |
| Tag-based filtering | Content validation |
| Responsive card layouts | Image serving |
| TOC navigation | Publish date ordering |

This split makes both sides simpler. The backend doesn't need to know what components exist. The frontend doesn't need to understand the database schema.

---

## Rendering Markdown on the Frontend

Content is stored as raw Markdown. The frontend renders it using `react-markdown` with plugins for GitHub Flavored Markdown and slug-based headings.

```tsx
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'

<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeSlug]}
  components={{
    h2: ({ node, ...props }) => <h2 className="prose-h2" {...props} />,
    code: ({ inline, className, children }) =>
      inline
        ? <code className="prose-inline-code">{children}</code>
        : <CodeBlock className={className}>{children}</CodeBlock>,
  }}
>
  {post.content}
</ReactMarkdown>
```

The `rehype-slug` plugin automatically generates IDs for every heading — which powers the floating table-of-contents on the blog detail page.

---

## Why This Architecture Scales

The pattern seems simple because it is. But it scales surprisingly far without changing the mental model.

- Add **pagination** — just add `?page=N&limit=10` to the list endpoint
- Add **search** — add `?q=term` and filter on the backend
- Add **tag filtering** — add `?tag=react` and use MongoDB's array query
- Add **scheduled posts** — add a `publishedAt` index and filter by date
- Add **draft mode** — add a `draft: boolean` field and exclude from public routes

None of these require rethinking the architecture. They're just additions.

> The backend owns content. The frontend owns experience. When that separation is clear and disciplined, everything else is just a feature on top of a stable foundation.
