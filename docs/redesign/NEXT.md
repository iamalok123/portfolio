# What to build next

Compared on 25 December 2026 with [ramx.in](https://ramx.in), [mohanx.in](https://www.mohanx.in) and [manishx.in](https://www.manishx.in). 

## Status, 25 December 2026

| Item | State |
| --- | --- |
| Status line | Was already on the home page; the words are in `content/profile.ts` |
| Project links | Five of six open. KIA Media's site is offline, so its page links to the source |
| Kind words | Built, hidden until `content/words.ts` has a real one |
| `/uses` | Built, from the settings on Alok's laptop |
| `/life` | Built with nine films. Languages and hobbies appear once added to `content/life.ts` |
| Two lab demos | Built: "Send fifty, slowly" and "Watch an app arrive" |
| `/numbers` | Built. Read counts appear after 500 reads; until then only the order shows |
| Useful button | Built |
| Series | Built, four series over ten posts |

## What they have and we don't

| Section | Who has it | Decision |
| --- | --- | --- |
| Kind words from clients and readers | Mohan | Build, once there are 3 real ones |
| Gear, editor setup, terminal (three pages) | Ram; Mohan has two, Manish one | Build as one page, `/uses` |
| Public visitor numbers | Manish, Mohan | Build as `/numbers`, with more than visitors |
| Side quests: gym, running, languages | Mohan | Build as `/life`, with movies inside |
| Movies | Ram, Mohan | A part of `/life`, not its own page |
| Status line: what I'm building, availability | Mohan, Manish | Build, small, under the name on the home page |
| Interface experiments made to be looked at | Ram | We have `/lab`; add two that use real project code |
| Downloads and stars on project covers | Manish | Only for a project that has some |
| Sponsor and support pages, crypto wallets | Mohan, Manish | Skip: it asks visitors for money before work |
| Empty "Designs" page | Mohan | Skip: never publish "coming soon" |
| Greeting screen in many languages | Mohan | Skip: it hides the page for seconds |

We already have what they lack: problem-solving visuals, working demos inside case studies, decisions with their cost, and search across everything.

## Step 1: proof (most useful to a recruiter)

1. **Status line.** One line under the name: what I'm working on now and whether I'm open to work. One field in `content/profile.ts`.
2. **Repair the weak project links.** KIA Media's site was offline when last checked, and Zephyr's button opens the first version. Each main project needs a working link or a 20-second recording.
3. **Kind words.** Three to six short quotes with name, role and a link to the original. On the home page after Projects, as paper notes in the style of our covers. Never invented, and published only with permission.

Done when: a visitor sees within one screen what I do now, and every main project can be tried or watched.

## Step 2: personality

4. **`/uses`.** One page with three tabs: Desk, Editor, Terminal. Each item gets one line on why I use it, and settings have a copy button.
5. **`/life`.** Movies as small printed posters in our cover style (drawn, not film stills), plus sport and languages.
6. **Two new lab pieces from real code:** the Gmail Studio send queue, and Zephyr's file stream appearing live.

Done when: both pages are in the search box, the footer and the sitemap, and work in dark, light and on a phone.

## Step 3: numbers and return visits

7. **`/numbers`.** Most-read posts, commits and problems solved per month, from data we already collect. Visitors are added when there is enough traffic to be worth showing.
8. **A "useful" button under posts.** One tap, no account, using the limits in `lib/guard.ts`. Comments wait: they need moderation and attract spam.
9. **Series for posts.** Group related posts ("Building Zephyr", "Learning by solving") with previous and next links.

Done when: each number names its source and date.

## Always

- Home stays short: new pages go under "More to explore", not in the bottom bar.
- No new outside services without adding them to the content policy in `next.config.ts`.
- Each step ships alone, after the usual checks.

## Needed from Alok

| For | What |
| --- | --- |
| Status line | One sentence, and whether I'm open to work |
| Project links | A working KIA Media address, or permission to remove the link |
| Kind words | 3 real messages, with permission to publish them |
| `/uses` | Laptop, phone, editor, theme, extensions, terminal |
| `/life` | 6 to 10 movies, any sport or hobby, languages |
