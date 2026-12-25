# alokhotta.site redesign plan

Written 25 December 2026, from a crawl of the five reference sites, the live site, this repo, and Alok's public profiles.

**The idea in one line:** a quiet black-and-white page, project covers drawn in ink on paper, and liquid glass only on the things that float.

## Contents

1. [How to use this plan](#1-how-to-use-this-plan)
2. [Where the site is today](#2-where-the-site-is-today)
3. [What the five sites do](#3-what-the-five-sites-do)
4. [Design direction](#4-design-direction)
5. [Five things only this site has](#5-five-things-only-this-site-has)
6. [Pages](#6-pages)
7. [Home page, section by section](#7-home-page-section-by-section)
8. [Other pages](#8-other-pages)
9. [Content: facts, fixes and draft copy](#9-content-facts-fixes-and-draft-copy)
10. [Architecture](#10-architecture)
11. [Budgets and quality gates](#11-budgets-and-quality-gates)
12. [Build phases](#12-build-phases)
13. [What gets removed](#13-what-gets-removed)
14. [What Alok needs to supply or decide](#14-what-alok-needs-to-supply-or-decide)
15. [Reference index and gaps](#15-reference-index-and-gaps)

---

## 1. How to use this plan

Every design item carries a **Ref** with a live link and a screenshot in [`references/`](references/). For each item, the person or agent building it should:

1. Open the screenshot and the live page.
2. Read "Take" (the pattern to use) and "Change" (how ours differs).
3. Build it, then capture ours at 1440 and 390 wide, in light and dark.
4. Compare the captures side by side with the reference before calling it done.

**What copying means here.** Layout patterns, section order and interaction ideas are fair to reuse. Other people's code, illustrations, mascots, photos and written words are not. A recruiter may well have seen these sites, so the page has to read as Alok's.

The `references/` folder ignores itself in git, because this repo is public and those are screenshots of other people's sites.

---

## 2. Where the site is today

### Measured

One load per site in headless Chrome at 390 px wide, no throttling. Treat the timings as rough and the sizes as reliable.

| | alokhotta.site | ramx.in | mohanx.in | manishx.in | adityajaiswal.com |
|---|---|---|---|---|---|
| Mobile page height | **16,875 px** | 4,021 | 8,009 | 3,862 | 4,904 |
| Readable text in the raw HTML | **36 characters** | 2,944 | 6,797 | 302 | 1,324 |
| Data loaded | 1,407 KB | 1,851 | 2,494 | 3,519 | 572 |
| JavaScript | 405 KB | 443 | 715 | 376 | 200 |
| Web fonts loaded | **0** | yes | yes | yes | yes |
| Largest paint | 2.3 s | 2.6 s | 3.6 s | 1.4 s | 0.6 s |

### Broken now, worth fixing before any redesign

| # | Problem | Evidence |
|---|---|---|
| 1 | **The résumé and the site show different emails.** Résumé: `alohotta10@gmail.com`. Site: `alokhotta10@gmail.com`. One of them loses recruiter mail. | `resume.pdf` mailto link; `Contact.tsx:37`; `CommandPalette.tsx:316` |
| 2 | **The current job is missing.** GeeksforGeeks lists Software Engineer Intern at RSPL, Dec 2026 – Present. Neither the site nor the résumé mentions it. | GeeksforGeeks profile |
| 3 | **The only client project is offline.** KIA Media returns Vercel's `DEPLOYMENT_NOT_FOUND`, for the site and its backend. | `kia-mediaworks.vercel.app` |
| 4 | **The résumé's Zephyr link shows "Access Denied (403)"** in a normal browser on Alok's machine, and to requests identifying as the LinkedIn, X and Google bots. It could be blocking this network after the crawl, so check from a phone on mobile data. | `zephyre-q590.onrender.com`; likely its Arcjet rules |
| 5 | **Five project covers return 404:** CareIQ, ByteChat, N-Queen, Snake Game, Currency Converter. The database points at `.webp` files that were never added. | [now-03](references/now-03-projects.jpg) |
| 6 | **The favicon is a 906 KB photo.** That is about two thirds of the page's total weight. | `index.html` icon link → `photo.png` |
| 7 | **The site's font never loads.** CSS asks for Inter, but nothing downloads it, so visitors see their system font (Segoe UI on Windows). | `index.css` `--font-sans`; no `@font-face` anywhere |
| 8 | **`/ai` runs a script with no licence.** Its own header says to check with the authors before using it on a public site. | `public/swarm-cursors.js`, lines 1–14 |
| 9 | **One post follows Ram's too closely.** "AI Can't Save Bad Engineering" has the same title, the same date (25 May 2026) and at least five of the same section headings as [his post](https://ramx.in/blog/ai-cant-save-bad-engineering). The prose is mostly different, but one short passage matches. | [ram-06](references/ram-06-blog-post.jpg) |

### Why it doesn't read as senior

- **It says less than the truth.** The site claims 700+ problems. The profiles show 1,001 on LeetCode and 1,005 on GeeksforGeeks.
- **It also says more than it can prove.** Lines such as "95%+ citation grounding accuracy", "zero delivery failures" and "100/100 Lighthouse" have no source. An interviewer will ask.
- **Everything has equal weight.** Fourteen projects share one grid, so Snake Game sits beside Zephyr.
- **The template shows.** `// ABOUT_ME` labels above every heading, all-caps extra-bold type, alternating timeline cards, a scrolling banner and a grain overlay are all common portfolio defaults.
- **Search engines and link previews get an empty page.** Unknown URLs also return 200, and `/rss.xml` returns the home page.

### Under the hood

- **Content lives in three places:** static files in the frontend, MongoDB, and image folders in the backend. They disagree, which is what broke the covers. When the API is cold, visitors get 3 shortened posts instead of the real 11.
- **ESLint reports 49 errors.**
- **Eleven dependencies are never imported:** `@mdx-js/react`, `@mdx-js/rollup`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/themes`, `dotenv`, `gray-matter`, `react-type-animation`, `rehype-pretty-code`, `date-fns`. `motion` duplicates `framer-motion`.
- **Two components are never used:** `SystemTelemetryModal` (406 lines) and `RevealSection`.
- **Security gaps in the API:** the contact email inserts raw user input into HTML, blog search builds a regular expression from raw query text, and `/health` publishes memory usage.

---

## 3. What the five sites do

### At a glance

| Site | Built with | Its one strong idea | Page width |
|---|---|---|---|
| [ramx.in](https://ramx.in) | Next.js 16.1.6, Tailwind | Restraint: a résumé that happens to be a website | 640 px column |
| [mohanx.in](https://www.mohanx.in) | Next.js 16.4.6, Tailwind | An animated banner over a profile layout | 768 px column |
| [manishx.in](https://www.manishx.in) | Vite, client-rendered | Dashed frames and corner brackets | 700 px column |
| [tobiii.vercel.app](https://tobiii.vercel.app) | Vue, Lenis | Layered liquid glass over black | Full width |
| [adityajaiswal.com](https://www.adityajaiswal.com) | Next.js 16.1.1, Tailwind | A Mac: the notch and dock react to scroll | 1,120 px |

### What the three theme sites share

This is the skeleton to follow. All three have:

- One narrow centred column, 640–768 px, with no side-by-side hero.
- Identity first: picture, name, role and social links within the first screen.
- A short preview of each section with a "Show all" button leading to its own page.
- Project covers as the main colour on an otherwise neutral page.
- Status chips: "Working", "Building", "Active".
- Small personal pages: gear, setup, books, movies.
- A live clock, last-played song or activity graph that shows someone is home.

Ram and Mohan also share **Instrument Serif** for display type, white covers with thin blue-violet line drawings, a quote card and a pixel mascot. Those four are their signature, so ours uses none of them.

### ramx.in: structure and reading

| Page | What it does | Take | Change |
|---|---|---|---|
| [Home](https://ramx.in) · [shot](references/ram-01-home.jpg) · [dark](references/ram-02-home-dark.jpg) | Name, experience as plain rows, four projects, components, three posts | Section order, plain rows, "Show all" pattern | Add proof numbers, use our own covers |
| [Blog](https://ramx.in/blog) · [shot](references/ram-05-blog-index.jpg) | Tag pills with counts, title, one-line summary, date | The whole list layout | Add reading time and a pinned post |
| [Post](https://ramx.in/blog/cursor-code-indexing) · [shot](references/ram-06-blog-post.jpg) | Floating black pill shows the current section and reading progress | The progress pill | Make it glass and open a contents list on tap |
| [Projects](https://ramx.in/projects) · [shot](references/ram-07-projects.jpg) | Six large cards, then small projects as an accordion | The two-tier split, exactly | Our covers show real architecture |
| [Case study](https://ramx.in/projects/editr) · [shot](references/ram-08-case-study.jpg) | Problem, what broke, how it was solved, interactive demo | The story order and the embedded demo | Add a decisions table and test evidence |
| [Components](https://ramx.in/components) · [shot](references/ram-09-components.jpg) | Side-scrolling live interface experiments | The idea and the carousel | Build ours from real project UI |
| [Work](https://ramx.in/work) · [shot](references/ram-10-work.jpg), [Mohan's](references/mohan-11-work.jpg) | Company, dates, tool icons, bullet list | The row layout | Fewer bullets, each with a result |
| [Gears](https://ramx.in/gears), [Setup](https://ramx.in/setup), [Terminal](https://ramx.in/terminal), [Books](https://ramx.in/books) | Simple lists with small icons | Merge the first three into one `/uses` page | Only list what Alok really uses |
| Search (Ctrl K) · [shot](references/ram-03-command-search.jpg) | Blurs the page and searches posts | The blur and the simple field | Search everything, not only posts |

*Do better than Ram:* on mobile his mascot sits on top of the "Home" link ([shot](references/ram-04-mobile.jpg)).

### mohanx.in: personality

| Page | What it does | Take | Change |
|---|---|---|---|
| [Home](https://www.mohanx.in) · [light](references/mohan-01-home-light.jpg) · [dark](references/mohan-02-home-dark.jpg) | Animated banner, overlapping avatar, availability chip, intro with underlined links | Banner plus avatar composition | Our banner is a lens over a paper print ([5.1](#51-the-lens)) |
| Bottom dock · [shot](references/mohan-03-stack-projects.jpg) | Icon navigation in a floating pill | Dock navigation | Real liquid glass, labels on hover, hides near the page end |
| GitHub and Insights · [shot](references/mohan-04-github-insights.jpg) | Four stats over a contribution grid; visitor chart | Stats above the grid | One combined "proof" block |
| [Case study](https://www.mohanx.in/projects/vector-ui) · [shot](references/mohan-07-case-study.jpg) | Year, role and team size above the title | That metadata line | Same line on every project |
| [Contact](https://www.mohanx.in/contact) · [shot](references/mohan-08-contact.jpg) | One clean form card | The single card | Drop the required phone field |
| [Side quests](https://www.mohanx.in/side-quests) · [shot](references/mohan-09-side-quests.jpg) | Radar chart of gym lifts | A chart of something personal | Ours becomes `/dsa` ([5.4](#54-the-dsa-page)) |
| Footer · [shot](references/mohan-06-footer.jpg) | Huge "Let's talk", links, dithered globe | The oversized closing line | Our own words, no globe |

*Do better than Mohan:* the greeting loader still covered the page three seconds in ([shot](references/mohan-10-loader.jpg)), and on a 900 px tall screen the dock covers his main button.

### manishx.in: detail

| Page | What it does | Take | Change |
|---|---|---|---|
| [Home](https://www.manishx.in) · [shot](references/manish-01-home.jpg) | Three-line bio, live clock, experience rows that expand, proof badges on covers ("4k+ downloads") | Expanding rows, badges with real numbers, greyscale covers that colour on hover | Dashed frames only on `/uses` |
| Skills · same shot | Two marquee rows moving in opposite directions | One slow row | Pauses on hover, static for reduced motion |
| [Analytics](https://www.manishx.in/analytics) · [shot](references/manish-02-analytics.jpg) | Public traffic page | The idea, later | Only once there is traffic to show |
| [Resume](https://www.manishx.in/resume) · [shot](references/manish-03-resume.jpg) | Embedded PDF and a download button | Download button | Ours is real HTML text ([8](#8-other-pages)) |

*Do better than Manish:* the images on his home page weigh about 3 MB, and pages open on a loader ([shot](references/manish-04-loader.jpg)).

### tobiii.vercel.app: liquid glass

Tobi uses **no refraction filter at all**. The look comes from five stacked CSS layers, read directly from the site:

| Layer | His value (strong variant) | Job |
|---|---|---|
| Blur | `blur(18px) saturate(210%) brightness(1.12)` | Pulls colour through from behind |
| Fill | white at 11% → 3.5% → 7.5%, top to bottom | Body of the glass |
| Shine | soft white glow at the top left, fainter at the bottom right | Light source |
| Edge | 1 px white at 14% | Outline |
| Rim and depth | a diagonal white gradient on the border, bright inner top line, dark soft shadow | Thickness |

- **Refs:** [full page](references/tobi-01-home-full.jpg), [glass rows](references/tobi-03-glass-rows.jpg), [glass cards](references/tobi-04-glass-cards.jpg), [3D card ring](references/tobi-02-3d-cards.jpg)
- **Take:** the layer recipe, for floating controls only.
- **Leave:** the starfield, black hole, scroll-locked intro, percentage loader and gradient headings.

*Do better than Tobi:* nearly everything on his page is glass, so nothing stands out. Glass over plain black also has nothing to bend. Ours always floats over paper, ink or a picture.

### adityajaiswal.com: smoothness

| Moment | What it does | Take | Change |
|---|---|---|---|
| Hero · [shot](references/aditya-01-hero.jpg) | One plain sentence with a point of view | One confident sentence | Ours, in Alok's voice |
| Notch · [shot](references/aditya-02-notch-dock.jpg) | A bar at the top changes to name the project in view | The live status idea | Merge with Ram's progress pill |
| Dock · [same](references/aditya-02-notch-dock.jpg) | Grows to include each app icon once projects appear | The dock that changes with context | Fewer icons |
| GitHub · [shot](references/aditya-03-github.jpg) | Contribution grid with two streak badges | Clean grid styling | Ink tones, not blue |
| Booking · [shot](references/aditya-04-booking.jpg) | Pick a length and a day right on the page | In-page day picker | Link to Alok's existing Cal.com |

His page is also the lightest and fastest of the five. That speed is a large part of why it feels smooth.

---

## 4. Design direction

### Three materials, three jobs

| Material | Used for | Never used for |
|---|---|---|
| **Paper** | The page and project covers | Fake textures or grain overlays |
| **Ink** | Type, rules and line drawings | Decoration with no meaning |
| **Glass** | Dock, status pill, search, mobile sheet, the hero lens | Cards, sections or backgrounds |

**Colour rule:** the page is pure black and white. Colour appears only inside pictures and on small live-status dots. That is what makes one coloured image hit hard.

### Colour tokens

| Token | Light | Dark | Contrast on page |
|---|---|---|---|
| `--page` | `#FFFFFF` | `#000000` | – |
| `--ink` | `#0A0A0A` | `#F5F5F5` | 19.8 / 19.3 |
| `--ink-soft` (secondary text) | `#5C5C5C` | `#A3A3A3` | 6.7 / 8.3 |
| `--ink-faint` (dates, captions) | `#767676` | `#8A8A8A` | 4.5 / 6.1 |
| `--rule` | `#0A0A0A` at 10% | `#FFFFFF` at 14% | – |
| `--paper` (covers only) | `#F6F5F1` | `#F6F5F1` | covers stay paper in dark mode |
| `--live` (status dot, text) | `#0A7A3D` | `#3DDC84` | 5.4 / 11.8 |

Each project owns one pop colour, used only in its cover and case-study diagrams: Zephyr vermilion `#FF4D1C`, StudyFlow cobalt `#2F5BFF`, Social AI magenta `#E0218A`, CareIQ green `#00A86B`, KIA Media amber `#FFB000`, Gmail Agent red `#D93025`.

### Type

| Role | Face | Why |
|---|---|---|
| Display, names, post titles | **Newsreader** (variable, with italic) | A newspaper serif suits paper and ink, and it isn't the Instrument Serif that Ram and Mohan share |
| Everything else | **Geist** | Clean at small sizes |
| Code and numbers in tables | **Geist Mono** | Only for code and data |

- All three are open source and self-hosted through `next/font`, so nothing shifts on load.
- Sizes: 13, 15, 17 (body), 20, 28, 40, 64. The 64 appears once per page at most.
- Body line height 1.65, measure 65–72 characters, heading tracking no tighter than -0.03em.
- Sentence case everywhere. No all-caps labels above headings.

### Layout

- Main column **720 px**. Covers and case-study media may break out to **1,040 px**.
- 64 px between home sections, 40 px on mobile, with more space above a heading than below it.
- Corners: 14 px on covers, full pills on small controls, square on rules and tables.

### The glass recipe

```css
.glass {
  --g-fill: linear-gradient(180deg, rgb(255 255 255 / .62), rgb(255 255 255 / .38) 50%, rgb(255 255 255 / .5));
  --g-shine: radial-gradient(120% 80% at 18% -20%, rgb(255 255 255 / .7), transparent 55%);
  --g-rim: linear-gradient(140deg, rgb(255 255 255 / .95), rgb(255 255 255 / .1) 35%, rgb(0 0 0 / .06) 68%, rgb(255 255 255 / .7));
  position: relative;
  isolation: isolate;
  background: var(--g-shine), var(--g-fill);
  backdrop-filter: blur(16px) saturate(180%);
  box-shadow: 0 12px 32px -12px rgb(0 0 0 / .28), 0 1px 2px rgb(0 0 0 / .08);
}
.dark .glass {
  --g-fill: linear-gradient(180deg, rgb(255 255 255 / .13), rgb(255 255 255 / .05) 50%, rgb(255 255 255 / .09));
  --g-shine: radial-gradient(120% 80% at 18% -20%, rgb(255 255 255 / .26), transparent 52%);
  --g-rim: linear-gradient(140deg, rgb(255 255 255 / .6), rgb(255 255 255 / .06) 32%, transparent 68%, rgb(255 255 255 / .32));
}
/* The rim: a 1px gradient border cut out with a mask */
.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: var(--g-rim);
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  pointer-events: none;
}
@supports not (backdrop-filter: blur(1px)) { .glass { background: var(--page); } }
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  .glass { background: var(--page); backdrop-filter: none; outline: 1px solid var(--ink); }
}
```

These are starting values. Tune them on screen over a cover, plain white and plain black.

**Glass limits:** no more than two glass surfaces visible at once, never glass on glass, and text on glass must still reach 4.5:1 over the busiest cover.

### Motion

| Token | Value | For |
|---|---|---|
| `--fast` | 140 ms | Press, hover |
| `--base` | 240 ms | Pills, rows, theme |
| `--slow` | 420 ms | Page and cover transitions |
| `--out` | `cubic-bezier(.16, 1, .3, 1)` | Everything arriving |
| Dock spring | stiffness 380, damping 30 | Dock magnification only |

- **One authored moment:** the lens in the hero.
- **Continuity:** a project cover grows into its case-study header using view transitions.
- **No fade-up on every section.** Content is simply there, and it also stays visible if scripts fail.
- **Native scrolling.** Lenis goes. Of the five sites, only Tobi's showed it.
- **Reduced motion:** the lens becomes a plain colour image, the marquee stops, transitions become short fades.

---

## 5. Five things only this site has

These stop the result from looking like a fourth copy of the same template.

### 5.1 The lens

A wide banner shows a black-and-white halftone print on paper. A liquid glass lens follows the pointer, bending the image and revealing it in **full colour** underneath. It is the whole theme in one gesture: black and white, paper, pop colour, glass.

- **Picture:** the Konark Sun Temple wheel. It is from Odisha, it is a sundial, and nobody else has it. Alok's own photo is best.
- **Build:** one small WebGL shader with two textures (print and colour), no 3D library, target under 6 KB.
- **On touch:** the lens drifts slowly by itself and can be dragged.
- **Fallbacks:** without WebGL or with reduced motion, show the static print, with colour on tap.
- **Rules:** the still image paints first; the shader starts after the page is idle and stops when off screen.
- **Refs:** banner position from [Mohan](references/mohan-01-home-light.jpg), glass from [Tobi](references/tobi-04-glass-cards.jpg).

### 5.2 Covers that are the real architecture

Ram and Mohan use decorative line drawings. Ours are **true system diagrams**: ink lines on paper, one pop colour. On hover or focus, a coloured pulse travels the actual path of a request.

| Project | What the cover draws |
|---|---|
| Zephyr | Prompt → Arcjet shield → Inngest queue → Gemini stream → parser → live preview |
| StudyFlow | PDF → chunks → two lanes (vector and BM25) → merged answer with sources |
| Social AI | One draft → scheduler → four networks, with the retry loop drawn in |
| CareIQ | Policy document → rules → scored hospital list |
| Gmail Agent | Inbox → agent → draft → person approves |
| KIA Media | A contact sheet of the site's own frames |

They are SVG components, so they are sharp, light, theme-safe and reusable as the case-study diagram and the share image. Check every arrow against the repo before publishing.

### 5.3 Proof with sources

A single quiet row under the intro. Each number links to the profile it came from and shows when it was last updated.

> **1,001** LeetCode solved · **1,900** contest rating · **#1** institute rank on GeeksforGeeks · **802** GitHub contributions this year

### 5.4 The DSA page

None of the five sites has one, and over 2,000 problems solved across two platforms is Alok's rarest strength. `/dsa` shows difficulty split, contest history, topics, both platforms, and five written solutions that show how he thinks.

### 5.5 Search that does things

Ctrl K or the dock's search opens a glass palette that covers pages, projects, posts and actions: copy email, download résumé, change theme, book a call. The current 569-line palette already works, so this is a restyle and a trim.

---

## 6. Pages

| Route | Status | Purpose | Main reference |
|---|---|---|---|
| `/` | Rebuild | Who, proof, work, writing, contact | [Ram](references/ram-01-home.jpg) + [Mohan](references/mohan-01-home-light.jpg) |
| `/work` | **New** | RSPL, freelance, hackathons, education | [Ram](references/ram-10-work.jpg) |
| `/projects` | Rebuild | Six main projects, then a compact list | [Ram](references/ram-07-projects.jpg) |
| `/projects/[slug]` | **New** | Full case study, replacing the modal | [Ram](references/ram-08-case-study.jpg) + [Mohan](references/mohan-07-case-study.jpg) |
| `/blog` | Rebuild | List with tag filter | [Ram](references/ram-05-blog-index.jpg) |
| `/blog/[slug]` | Rebuild | Reading page with progress pill | [Ram](references/ram-06-blog-post.jpg) |
| `/dsa` | **New** | Problem-solving record | Own idea |
| `/resume` | Rebuild | HTML résumé with PDF download | [Ram](references/ram-14-resume.jpg) |
| `/contact` | Rebuild | Form, email, booking link | [Mohan](references/mohan-08-contact.jpg) + [Aditya](references/aditya-04-booking.jpg) |
| `/lab` | **New, after launch** | Live interface experiments | [Ram](references/ram-09-components.jpg) |
| `/uses` | **New** | Hardware, editor, terminal in one page | [Ram](references/ram-11-gears.jpg), [terminal](references/ram-12-terminal.jpg) |
| `/books` | **New, optional** | Books, one honest line each | [Ram](references/ram-13-books.jpg) |
| `/rss.xml`, sitemap, share images | **New** | Reach | [Ram's feed](https://ramx.in/blog/feed.xml) |
| `/ai`, `/AI`, `/Ai` | **Remove**, redirect to `/` | Unlicensed script | – |
| `/project`, `/blogs` | Redirect | Keep old links alive | – |

**Dock:** Home, Projects, Writing, Work, Contact | Search, Theme. Everything else is reachable from the home page, footer and search.

**Skipped on purpose:** sponsor page, sound effects, visitor counter, mascot, quote cards, loading screens, movies. Testimonials wait until there are real ones; KIA Media is the first person to ask.

---

## 7. Home page, section by section

```
┌───────────────────── 720 ─────────────────────┐
│ ░░░░░░░ halftone print on paper ░░░░( lens )░ │  1  banner
│ ┌──────┐                                      │
│ │ face │                      ● Open to work  │  2  identity
│ └──────┘                                      │
│ Alok Hotta                                    │
│ One sentence about what he does.              │
│ [Email me] [Résumé]   gh  in  x  lc  gfg      │
│ 1,001 solved · 1,900 rating · #1 · 802        │  3  proof
│ Experience ────────────────────────────────   │
│ RSPL  ● Working             Dec 2026 – now  ⌄ │  4
│ Projects                                      │
│ ┌──────────────┐ ┌──────────────┐             │  5
│ │ ink diagram  │ │ ink diagram  │             │
│ └──────────────┘ └──────────────┘             │
│ Activity  ▪▪▫▪▪▪▫▫▪▪▪▪▫▪▪▪▪▪▪                 │  6
│ Writing   title ............... date          │  7
│ Stack     ← slow row of ink icons →           │  8
│ Uses · Books · Lab                            │  9
│ Have something worth building?                │ 10
└───────────────────────────────────────────────┘
            (⌂  ▤  ✎  ▣  ✉ │ ⌕  ◐)               glass dock
```

| # | Section | Contents | Ref | What changes from the reference |
|---|---|---|---|---|
| 1 | Banner | The lens, 720 × 280 (220 tall on mobile) | [mohan-01](references/mohan-01-home-light.jpg) | Interactive print instead of a space animation |
| 2 | Identity | Photo (existing black-and-white portrait), name, sentence, status, two buttons, five links | [mohan-01](references/mohan-01-home-light.jpg), [aditya-01](references/aditya-01-hero.jpg) | A real face, not an avatar. Must fit a 1440 × 900 screen without the dock covering a button |
| 3 | Proof | Four numbers with links | [mohan-04](references/mohan-04-github-insights.jpg) | Plain text row, not stat cards |
| 4 | Experience | RSPL, freelance; rows expand | [ram-01](references/ram-01-home.jpg), [manish-01](references/manish-01-home.jpg) | Hackathons move to `/work` |
| 5 | Projects | Zephyr, StudyFlow, Social AI, CareIQ, then "All projects" | [ram-07](references/ram-07-projects.jpg), [mohan-03](references/mohan-03-stack-projects.jpg) | Architecture covers; one proof badge each |
| 6 | Activity | GitHub grid in ink tones, three stats | [aditya-03](references/aditya-03-github.jpg) | Five greys, no blue |
| 7 | Writing | Three posts as text rows | [ram-01](references/ram-01-home.jpg) | No cover images here |
| 8 | Stack | One marquee row, icons coloured on hover | [manish-01](references/manish-01-home.jpg) | Replaces six skill cards and 37 chips |
| 9 | More | Three plain links | [mohan-05](references/mohan-05-blog-tools.jpg) | – |
| 10 | Closing | Large line, email, footer links, last updated date | [mohan-06](references/mohan-06-footer.jpg) | Our own sentence, no globe |

**Mobile:** same order, one column, two-by-two proof grid, dock with five icons and a "more" sheet. Target height under 5,500 px, down from 16,875.

---

## 8. Other pages

### Case study `/projects/[slug]`

**Refs:** [ram-08](references/ram-08-case-study.jpg), [mohan-07](references/mohan-07-case-study.jpg)

1. Year · role · team size, then name, one sentence, live and code links.
2. The cover, 1,040 px wide, arriving by view transition from the card.
3. **The problem**, in three sentences.
4. **What broke first.** The honest part, and what makes it read as senior.
5. **How it works**, with the diagram and numbered steps.
6. **Decisions**, as a table: choice, alternative, why, cost.
7. **A demo** that can be touched: Zephyr's streaming parser repairing broken JSON, or StudyFlow's two search lanes ranking the same query.
8. **Evidence:** tests, a measured number with its method, a link to the file.
9. **What I'd change.** Then the next project.

### Projects `/projects`

Six main cards in two columns, then "Smaller things" as an accordion: Dev Events, ByteChat, Expense Tracker, N-Queen Visualizer, Social AI for Next.js. Filter only if the list passes twelve.

### Blog

- **List:** tag pills with counts, title in serif, summary, date, reading time.
- **Post:** 680 px measure, code highlighted at build time, copy buttons, footnotes, related posts, share image made from the title.
- **Progress pill:** glass, top centre. Shows the current heading and a progress ring; tapping it opens the contents. Outside posts, the same pill names the project in view, as [Aditya's notch](references/aditya-02-notch-dock.jpg) does.

### Work `/work`

Company, role, dates, place, tools, and two or three lines that each end in a result. Then hackathons, then education with CGPA 8.9.

### Résumé `/resume`

Real HTML text built from the same content files, plus the PDF for download. It can't drift from the site, search engines can read it, and it removes about 1.5 MB of PDF viewer code.

### Contact `/contact`

Name, email, message. No subject and no phone. Beside it: copy email, book on Cal.com, expected reply time. Clear sending, sent and failed states, with the typed message kept on failure.

### DSA `/dsa`

- **Header:** both platforms' totals and the contest rating.
- **Charts:** rating over 56 contests; difficulty split. Ink only.
- **Topics:** a ranked list, not a radar chart.
- **Five solutions:** the key insight, the mistake made first, the code.

### 404

One line, a search field and three links, returning a real 404 status.

---

## 9. Content: facts, fixes and draft copy

### Verified facts, 25 December 2026

| Fact | Value | Source |
|---|---|---|
| LeetCode solved | 1,001 (282 easy, 560 medium, 159 hard) | LeetCode API |
| LeetCode contests | Rating 1,900, top 4.75%, 56 contests, Knight | LeetCode API |
| GeeksforGeeks | 1,005 solved, score 2,523, institute rank 1, longest daily streak 90 | Profile |
| GitHub | 37 public repos, 802 contributions in the last year, 180 active days, longest streak 33 | GitHub |
| Job | Software Engineer Intern, RSPL, Dec 2026 – Present | GeeksforGeeks profile, **Alok to confirm** |
| Hackathon | First of 50+ teams in the college's internal SIH 2025 round, leading six people | Résumé |
| Degree | B.Tech CSE, Gandhi Engineering College, 2023–2027, CGPA 8.9 | Résumé |

### Statements to correct

| Now | Problem | Use instead |
|---|---|---|
| "700+ solved" (résumé also says 600+) | Out of date | 1,001, fetched automatically |
| "Rating 1850+" and "1900+" | Two versions on one site | 1,900, fetched automatically |
| "Top 4% globally" | Actually 4.75% | "Top 5%" |
| "Zephyr, 2024 – Present" | Its repos were created in January and July 2026 | 2026 |
| "Freelance, 2024 – 2025" | The KIA repo was created in December 2025 | Alok to confirm dates |
| "Alok Kumar" in the page description | Different name from everywhere else | Alok Hotta |
| "Open source contributor, GSoC candidate" | Eight pull requests to other people's repos, four merged, mostly training repos | Drop it until there is stronger work |
| Social AI "WebSockets" and "token-bucket" | Not found in the files checked | Drop, or point to the code |
| CareIQ "pgvector" | Not found in the files checked | Describe its document search as built |
| Résumé: Zephyr uses a "Sandpack-based sandbox" | No mention of Sandpack in the source files checked; it has its own sandbox proxy | Describe the sandbox that is really there |
| "95% accuracy", "35s to under 8s", "70% less time", "zero failures", "100/100" | No measurement found | Measure and link, or delete |

### Stronger than currently told

- **StudyFlow** really does run hybrid vector and BM25 search, with tests for both. The résumé only says "keyword-based retrieval".
- **Social AI**'s README reports 153 passing tests. That is a better badge than any percentage.
- **Zephyr**'s stream parser, which repairs truncated JSON from the model, is a great engineering story and isn't on the site.
- **Gmail Automation Agent** (November 2026, FastAPI and React) is recent, live and missing entirely.

### Draft copy

Alok should edit these until they sound like him.

> **Hero:** I build AI products end to end: the model calls, the queues behind them, and the interface on top.
>
> **Under it:** Software Engineer Intern at RSPL. Final-year computer science in Bhubaneswar.
>
> **Zephyr:** Describe a website, watch it get built. The hard part was what to do when the model stops mid-sentence.
>
> **StudyFlow:** Ask your PDFs questions and get answers that point to the page.
>
> **Social AI:** Write once, publish to four networks, and recover when one of them says no.
>
> **CareIQ:** Finds hospitals your insurance will actually cover. Built for a GE HealthCare hackathon.
>
> **Closing:** Have something worth building?

### Writing

- Rewrite "AI Can't Save Bad Engineering" from Alok's own experience with a new title and structure, or take it down. If Ram's post inspired it, say so and link to it.
- Move all 11 posts from MongoDB into files, checking each for anything that isn't his own.
- Write three next: *What to do when the model stops mid-JSON*, *Vector or keyword search? I ran both*, *What 1,000 LeetCode problems did and didn't teach me*.

---

## 10. Architecture

### Recommendation: one Next.js 16 app

| | Keep Vite and Express | Move to Next.js 16 (recommended) |
|---|---|---|
| Search engines and previews | Empty HTML, patched by `api/og.js` for posts only | Full HTML on every page |
| Content | Three copies that drift | One copy, in the repo |
| Cold starts | Need fallback data | Pages are static, so none |
| Deployments | Two | One |
| Cost | Less change now | A rebuild, which the redesign mostly is anyway |

Ram, Mohan and Aditya all run Next.js 16, and Alok has already shipped with it.

**On micro frontends:** separately deployed frontends solve a problem of many teams, and would make a one-person site slower. The useful part of the idea is strict boundaries, so each section below is a self-contained module with its own data, fallback and size limit.

### Folders

```
web/
├── app/                    routes only, thin
│   ├── (site)/page.tsx     home
│   ├── (site)/projects/[slug]/page.tsx
│   ├── (site)/blog/[slug]/page.tsx
│   ├── api/contact/route.ts
│   ├── api/views/[slug]/route.ts
│   ├── sitemap.ts · robots.ts · rss.xml/route.ts
│   └── opengraph-image.tsx
├── content/                the single source of truth
│   ├── profile.ts          name, email, status, links
│   ├── work.ts · uses.ts · books.ts
│   ├── projects/*.mdx
│   └── posts/*.mdx
├── modules/                one folder per section
│   └── lens/ covers/ dock/ pill/ palette/ activity/ proof/ contact/
├── ui/                     button, row, chip, glass, rule
└── lib/                    content loading, stats, validation
```

### Module contracts

| Module | Runs on | Data | If data fails | JS limit (gzip) |
|---|---|---|---|---|
| Identity, experience, projects, writing | Server | `content/` | Can't; fails the build instead | 0 KB |
| Proof | Server, refreshed daily | LeetCode, GitHub | Last saved numbers with their date | 0 KB |
| Activity | Server, refreshed daily | GitHub contributions | Section hides | 2 KB |
| Covers | Server SVG and CSS | None | – | 0 KB |
| Dock | Browser | Route list | Works as plain links | 8 KB |
| Pill | Browser | Headings on the page | Hides | 3 KB |
| Lens | Browser, after idle | Two images | Static print | 6 KB |
| Palette | Browser, loaded on open | Built search index | Link to `/projects` | 15 KB |
| Contact | Browser and API | – | Shows the email address | 6 KB |

**Rules:** modules never import each other, only `ui/`, `lib/` and `content/`. A lint rule enforces it.

### Data

- **Content** is typed and checked with Zod at build time. A missing cover or wrong date stops the deploy, so the 404 covers can't come back.
- **LeetCode and GitHub** are fetched on the server once a day, with a saved copy in the repo as backup. GeeksforGeeks has no public API, so that figure is entered by hand with its date.
- **MongoDB** stays for contact messages and post views only.

### Contact API

Validate with Zod, escape all input before it goes into the email, add a hidden spam field, and limit to 5 messages per hour per address using a shared store, because in-memory limits don't hold on serverless. Report success only once the message is saved or sent.

### Search and sharing

Unique title and description per page, structured data for the person, posts and projects, a sitemap of every page (today's lists four), a real RSS feed, generated share images, and a proper 404.

### Dependencies

- **Keep:** `react`, `tailwindcss`, `motion`, `zod`, `next-themes`, `lucide-react`, `@radix-ui/react-dialog`, `mongoose`, `nodemailer`.
- **Add:** `next`, an MDX loader, `shiki`.
- **Drop:** everything else, including `react-pdf`, `axios`, `react-bootstrap-icons`, `@studio-freight/lenis`, and the eleven unused packages.

---

## 11. Budgets and quality gates

| Measure | Now | Target |
|---|---|---|
| JavaScript, home, first load | 405 KB | Under 170 KB |
| Total data, home, mobile | 1,407 KB | Under 600 KB |
| Largest paint, mid-range phone on 4G | Not measured | Under 2.0 s |
| Layout shift | 0 | Under 0.02 |
| Slowest interaction | Not measured | Under 200 ms |
| Lighthouse, all four scores | Not measured | 95 or more, saved as evidence |
| Lint and type errors | 49 lint errors | 0 |
| Mobile page height | 16,875 px | Under 5,500 px |

**Every page must pass:** keyboard-only use with visible focus, screen reader landmarks and labels, 4.5:1 text contrast in both themes, 200% zoom, reduced motion, 44 px touch targets, and widths of 360, 390, 768, 1,024 and 1,440.

---

## 12. Build phases

Each phase ends in something that can be looked at. Phases 4, 5 and 6 don't depend on each other.

### Phase 0: Fix the live site now

Small changes to the current code, worth shipping before the redesign.

- [ ] Correct whichever email is wrong, on the site or in the résumé.
- [ ] Add RSPL to the experience data and the résumé.
- [ ] Update the problem count, rating and percentile; remove unproven numbers.
- [ ] Add the five missing covers.
- [ ] Unblock Zephyr for visitors and link-preview bots.
- [ ] Redeploy KIA Media, or swap its link for a recording.
- [ ] Replace the 906 KB favicon with a 32 px icon.
- [ ] Remove `/ai` and `swarm-cursors.js`; redirect to `/`.
- [ ] Take down or rewrite the overlapping post.
- [ ] Escape contact email input and the blog search pattern; trim `/health`.

**Done when:** every link and image on the live site returns 200, and the site, résumé and profiles agree.

### Phase 1: Foundation

- [ ] Create `web/` with Next.js 16, strict TypeScript, Tailwind 4 and lint rules.
- [ ] Write `PRODUCT.md` with impeccable `init`, using sections 4, 5 and 9.
- [ ] Add colour, type, spacing and motion tokens, light and dark.
- [ ] Build `ui/`: button, row, chip, rule and glass.
- [ ] Make a private `/kit` page showing every piece in both themes.

**Done when:** glass passes contrast over white, black and a busy cover, next to [tobi-04](references/tobi-04-glass-cards.jpg).

### Phase 2: Content

- [ ] Define schemas; move the profile, work, projects and all 11 posts into `content/`.
- [ ] Add the stats fetcher with saved backups.
- [ ] Rewrite the six main project summaries from the code, not from the old site.

**Done when:** a deliberately broken entry fails the build.

### Phase 3: Home

- [ ] Sections 2 to 10 as static HTML, with a still image where the lens will go.
- [ ] Dock, theme switch and mobile sheet.

**Done when:** it compares well with [ram-01](references/ram-01-home.jpg) and [mohan-01](references/mohan-01-home-light.jpg), and mobile is under 5,500 px.

### Phase 4: Projects

- [ ] Draw the six covers and check each against its repo.
- [ ] Projects page and case-study template.
- [ ] Write Zephyr and StudyFlow in full first, each with one demo; then the other four.

**Done when:** someone who hasn't seen the code can explain how Zephyr works after two minutes on its page.

### Phase 5: Writing

- [ ] List, post page, highlighting, progress pill, RSS and share images.

**Done when:** all kept posts render correctly and old links still work.

### Phase 6: Work, résumé, contact, DSA, uses

- [ ] Five pages from the shared pieces, and the contact API.

**Done when:** a test message arrives, a failed send keeps the text, and the print view of `/resume` fits one page.

### Phase 7: Signature motion

- [ ] The lens, dock magnification, cover pulses, card-to-page transition and theme transition.

**Done when:** a mid-range Android phone holds 60 frames per second, and reduced motion still feels finished.

### Phase 8: Launch

- [ ] Impeccable `critique`, then `audit`, then `polish`. Fix what they find.
- [ ] Test all redirects, submit the sitemap, check share previews on LinkedIn and X.
- [ ] Switch the domain, keep the old deployment for two weeks, then retire `frontend/` and `backend/`.

**After launch:** `/lab`, `/books`, testimonials, public analytics, two posts a month.

### Notes for an agent using impeccable

- The skill is at `~/.agents/skills/impeccable`. Its launcher may download a program on first run, so ask Alok first.
- Once Alok approves this plan, sections 4 and 5 are the pinned direction. Skip the skill's random-direction step.
- The skill warns against decorative glass. Alok asked for glass, so it stays, within the limits in section 4.
- Two of its rules already shaped this plan: no labels above headings, and no noise overlays.

---

## 13. What gets removed

| Remove | Why |
|---|---|
| Loading screen and scroll progress bar | They delay or decorate; the pill does the useful part |
| `// SECTION` labels, all-caps headings, scrolling text banner | Template look |
| Grain overlays, glitch text, wire orb | Noise over content |
| Alternating timeline, stacking service cards, "Build / Scale / Ship / Polish" tiles | Space without information |
| Case-study modal and hover preview (729 lines) | Real pages can be linked and found |
| Snake Game, Currency Converter, Elevate AI, "My Portfolio" as projects | They pull the average down |
| Stat cards and skill grid | Replaced by the proof row and marquee |
| `/ai`, Lenis, `SystemTelemetryModal`, `RevealSection`, starter images in `src/assets` | Unlicensed, unneeded or unused |

---

## 14. What Alok needs to supply or decide

| # | Question | If there's no answer |
|---|---|---|
| 1 | Which email is correct? | Blocks Phase 0 |
| 2 | RSPL: full company name, start date, what may be said publicly, one thing shipped | List title and dates only |
| 3 | Is moving to Next.js all right? | Yes, as recommended |
| 4 | Banner picture: own photo of the Konark wheel, or another place that matters? | A public-domain Konark photo |
| 5 | Exact freelance dates and a sentence from KIA Media | Leave the quote out |
| 6 | Hardware, editor, extensions and books, for `/uses` and `/books` | Launch without them |
| 7 | "Open to work" while interning: full-time from 2027, freelance, or both? | "Open to full-time roles from 2027" |

---

## 15. Reference index and gaps

**Screenshot names:** `ram-*`, `mohan-*`, `manish-*`, `tobi-*` and `aditya-*` are the reference sites. `now-*` is the current site, for before and after: [home](references/now-01-home.jpg), [full home](references/now-02-home-full.jpg), [projects](references/now-03-projects.jpg), [blog](references/now-04-blog.jpg), [contact](references/now-05-contact.jpg), [mobile](references/now-06-mobile.jpg).

Blank bands in some full-page shots are sections that only appear on scroll, caught mid-animation. Open the live page for those.

**Not checked:**

- **LinkedIn** needs a sign-in, so nothing here comes from it. Compare section 9 with the profile.
- **X** refused the connection.
- **Manish's** Projects, Support and Uses pages, and **Mohan's** Setup and Movies pages, didn't load during the crawl.
- **Phone performance** has not been measured on a real device.
