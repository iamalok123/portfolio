# Writing a post

For anyone, or any AI agent, adding a post to the blog. You write words in one Markdown file. The site decides fonts, colours, spacing, animation, the contents list and the reading time. **Never add HTML, classes, colours or styles to a post.**

## Steps

1. Copy `content/posts/post-template.md` to `content/posts/my-post-name.md`. The file name becomes the address: `/blog/my-post-name`.
2. Replace the words. Remove `"draft": true` when it is ready to be public.
3. Put pictures in `public/blog/my-post-name/`.
4. Run `npm run post:check -- my-post-name`. It names each mistake, its line and the fix.
5. Look at it with `npm run dev`. Drafts show there and never on the live site.

To write a post you only touch those two places. You never need to edit a page, a component or `globals.css`.

## The block at the top

JSON between two `---` lines. Nothing outside this table is accepted.

| Key | Needed | What it is |
| --- | --- | --- |
| `title` | yes | 5 to 90 letters. It is the page's H1, so never repeat it in the text |
| `summary` | yes | 20 to 170 letters. One line under the title, in lists, in search and in Google |
| `date` | yes | `"2026-12-25"`, the day it is published |
| `updated` | no | The same form, when you change it in a way that matters |
| `tags` | yes | 1 to 6. Use ones that exist where you can: they are the filters on `/blog` |
| `cover` | yes | The picture at the top, in lists and on hover. See below |
| `series` | no | `{ "name": "Inside my projects", "part": 2 }` for posts meant to be read in order. Use the exact name of an existing series |
| `draft` | no | `true` keeps it off the live site |

`cover` holds words, not a design:

| Key | Needed | What it is |
| --- | --- | --- |
| `lead` | yes | The small line, up to 40 letters: `"Searching a PDF"` |
| `name` | yes | The big line, up to 34 letters: `"Two Ways at Once"` |
| `accent` | no | The part of `name` to colour: `"Two Ways"` |
| `pop` | yes | One colour: `"#3D5AFE"` |
| `image` | no | A 16:9 picture to use instead: `"/blog/my-post-name/cover.webp"` |

Without `image`, the site draws the cover from the words. A drawing made just for one post can be added later in `modules/covers/art.tsx`; until then it gets a standard one.

## The text

Order: opening paragraph, sections, a closing section, then `## Sources` if you used any.

| Block | Write | Rules |
| --- | --- | --- |
| Paragraph | plain text, empty line around it | Always open with one, before any heading |
| Section | `## Heading` | Appears in the contents pill. No two the same |
| Smaller part | `### Heading` | Only inside a `##`. Nothing deeper |
| Bold, italic, code | `**bold**` `*italic*` `` `code` `` | Bold is for the point, not for decoration |
| Link | `[words](/projects)` or `[words](https://…)` | Links to other sites get an arrow by themselves |
| Bullets | `- item` | Two spaces before `-` for a second level |
| Numbers | `1. item` | Only when order matters |
| Quote | `> text` | A line worth stopping on. One or two in a post |
| Note | `> [!NOTE]` then `> text` | Also `[!TIP]`, `[!WARNING]` and `[!TLDR]` |
| Picture | `![what it shows](/blog/my-post-name/file.webp "Caption")` | Alone on its line. Both texts are needed |
| Video | the same, with an `.mp4` file or a YouTube link | Keep clips short |
| Code | ` ```ts ` or ` ```ts title="lib/file.ts" ` | Languages: ts, tsx, cpp, bash, python, css, markdown, json, sql, text |
| Diagram | ` ```diagram Caption ` | See below |
| Table | `\| a \| b \|` | Up to four columns read well on a phone |

Pictures: webp, avif, png, jpg or svg, about 1600 pixels wide. If one should change in the dark theme, save the second as `file-dark.webp` beside it. It is found by itself.

### Diagrams

One arrow, or a chain of them, on each line. Words after `: ` label the last arrow.

````markdown
```diagram Sort the failure first, then handle it
A network fails -> Can time fix this?
Can time fix this? -> Wait 2, 4, 8 minutes: yes
Can time fix this? -> Ask for a new sign-in: no
```
````

Up to three boxes side by side, about 28 letters in a box, 22 in a label, and no arrows going back up.

## How the posts sound

- First person, short sentences, plain words. Explain a term the first time it appears.
- Start from something that happened. Say what failed before what worked.
- Only true things. Never invent a number, a quote, a user or a result. If something is a guess, say so.
- Headings say something: "Asking again is not a fix", not "Introduction" or "Conclusion".
- 500 to 1,500 words. A picture or a diagram where a paragraph would struggle.

## Where the looks live

Only for changing the design, never for writing: `ui/prose.tsx` maps each block to a component, `ui/figure.tsx` and `ui/diagram.tsx` draw pictures, "Articles" in `app/globals.css` styles them, `modules/pill` is the contents pill, and `lib/post-format.ts` holds the rules above.
