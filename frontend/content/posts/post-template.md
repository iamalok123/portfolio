---
{
  "title": "Every Block a Post Can Use",
  "summary": "The example to copy. It is a draft, so it never appears on the live site.",
  "date": "2026-12-25",
  "updated": "2026-12-26",
  "tags": ["Writing", "Example"],
  "cover": { "lead": "The example to copy", "name": "Every Block", "accent": "Block", "pop": "#3D5AFE" },
  "draft": true
}
---
Open with a paragraph. One or two short sentences that say what happened, or what the reader will get.

> [!TLDR]
> Copy this file, rename it, and replace the words. The page takes care of how everything looks.

## A section starts with two hashes

A paragraph is plain text with an empty line around it. Inside one you can use **bold** for the point, *italics* for a word you want heard, `code` for names, and [a link](/projects) to somewhere useful. A link that [leaves the site](https://nextjs.org) gets an arrow by itself.

### A smaller part starts with three

Use these only inside a section. They appear indented in the contents.

## Lists

Bullets, when order does not matter:

- Keep each one to a line or two
- Start them the same way
  - A second level is fine
  - A third is too much

Numbers, when it does:

1. Do this first
2. Then this
3. Then check it

## Pictures

A picture sits alone on its line. It gets a frame and a caption, and it opens larger.

![The lab demo with a reply cut in half: a slider above, and the files that survived below](/blog/post-template/lab.webp "The repair demo in the lab")

## Diagrams

You write the arrows. The page draws them.

```diagram What happens when you open a socket
Browser -> HTTP upgrade -> Server says yes
HTTP upgrade -> TCP connection: what is it?
HTTP upgrade -> Frames: what do they hold?
Server says yes -> Messages both ways
```

## Code

Always name the language. A file name is optional.

```ts title="lib/score.ts"
const score = 0.65 * meaning + 0.35 * words
if (score < 0.3) return null // a weak answer is worse than none
```

## Tables

| Failure | Can time fix it? | What to do |
|---|---|---|
| Timeout | Yes | Try again |
| Expired login | No | Ask for a new sign-in |

## Quotes and notes

> A line worth stopping on. One or two in a post, no more.

> [!NOTE]
> Something useful that would interrupt the paragraph.

> [!TIP]
> A shortcut the reader can use today.

> [!WARNING]
> Something that will cost them if they miss it.

## Sources

- Vaswani and others, [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
