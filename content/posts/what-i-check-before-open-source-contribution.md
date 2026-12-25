---
{
  "title": "What I Look For Before Contributing to Open Source",
  "summary": "The checklist I run through before giving a repository my time.",
  "date": "2025-11-07",
  "tags": ["Open Source", "GitHub", "Community", "Career"],
  "series": { "name": "Getting into open source", "part": 1 },
  "cover": { "lead": "What I check before", "name": "Contributing", "pop": "#7A3FF2" }
}
---

Before I contribute to a repository, I read the project like a product.

The code matters, but the health of the community matters more. A technically brilliant codebase where maintainers ghost contributors, issues sit unaddressed for months, and pull requests merge with no review feedback is a frustrating place to spend time. It doesn't matter how interesting the technology is.

This is my actual checklist before I invest real time in a repository.

## Repository Health

Health signals tell you whether this project is worth your time before you spend any of it.

### The Signals I Check First

| Signal | What I Look For |
|---|---|
| Recent merged PRs | At least a few merged PRs in the last 30 days |
| External contributors | Not just the core team — outside people getting merged |
| Maintainer response time | Issues or PRs answered within a reasonable timeframe |
| Issue quality | Clear problem statements, reproduction steps, labels |
| CONTRIBUTING.md | Exists, is readable, and has been updated recently |
| CI/CD | Tests run on every PR; broken builds block merge |

When I see all of these green, I know my effort has a reasonable chance of landing.

### Red Flags That Change My Decision

- Open issues with dozens of comments but no maintainer response
- Pull requests open for 3+ months with no review
- "Looking for maintainers" pinned at the top of the repo
- Last commit was 8 months ago
- Setup instructions that produce errors on a fresh clone

None of these are automatic disqualifiers. But they're signals to investigate before committing.

---

## Reading the Codebase

Once I've decided the repository is active and healthy, I spend time reading before touching any code.

I want to understand:

- The overall folder structure and naming conventions
- Which parts of the codebase are touched most often (hot paths)
- How tests are organized and what they cover
- How the project handles errors and edge cases
- What the coding style actually is — not just what the linter enforces

```bash
# Find the most frequently changed files
git log --name-only --pretty=format: | sort | uniq -c | sort -rn | head -20

# Understand who owns what
git log --follow -p -- src/core/engine.ts | head -100

# See how tests are structured
find . -name '*.test.ts' | head -20
```

> Reading the code before asking questions isn't just courtesy. It's the only way to ask questions that lead to real understanding instead of surface-level hand-holding.

---

## Starting Smaller Than Feels Right

The first contribution should be small. Not because small contributions don't matter — but because they're how you learn the project workflow without overwhelming anyone, including yourself.

A focused first contribution:

- Teaches you how the CI system works
- Shows you the PR format maintainers expect
- Gets you feedback from a real reviewer on a real contribution
- Builds a commit to your name in the repository history

### First Contribution Ideas

| Type | Example | Value |
|---|---|---|
| Bug reproduction | Write a failing test for an open issue | High — directly actionable |
| Documentation | Fix an unclear section in README or docs | Medium — quick to ship |
| Test coverage | Add tests for an untested function | High — teaches internals |
| Small fix | Fix a typo in an error message | Low — shows you're reading carefully |
| Issue question | Ask a precise question with code context | Medium — starts a relationship |

Don't start with a major feature or a refactor of core architecture. That comes after you've shown you understand the project and can ship reliably.

---

## Writing a Pull Request That Gets Reviewed

A pull request is a conversation, not just a code delivery.

The code is only part of the contribution. The explanation is what helps maintainers review it confidently — and what determines whether it gets prioritized or sits in the queue.

### What a Good PR Description Contains

**What changed.** Not just the implementation — the behavior. "When a user does X, the system now does Y instead of Z."

**Why it changed.** A link to the issue. A description of the bug or missing behavior. Context that helps the reviewer understand the problem before looking at the diff.

**How it was tested.** Which tests were added or updated. How to run them. What edge cases were considered.

**What tradeoff was made.** Every change makes tradeoffs. Name them. If you chose a simpler approach over a more flexible one, say why. If you couldn't cover a particular edge case, call it out.

```markdown
## What this PR does
Fixes the race condition in the user session handler when the token expires
during an active WebSocket connection (closes #1204).

## Changes
- Added cleanup logic in `sessionStore.ts` to invalidate in-flight connections
- Added test for the race condition using async mock timers
- Added `onExpiry` callback to the session config options

## Testing
Run: `npm test -- session.test.ts`
The new test reproduces the race condition and verifies the fix.

## Tradeoffs
The cleanup runs synchronously on token expiry. For high-volume cases,
this could be a bottleneck — but that's a separate optimization concern.
```

---

## Questions That Don't Waste Maintainer Time

Good questions come from having done the work of understanding first.

Before asking for help:

- What did you read in the codebase?
- What did you try?
- What did you observe when it failed?
- What is the specific decision or ambiguity you need help with?

A question shaped like that gets a real answer. A question shaped like "how do I get started?" gets a link to CONTRIBUTING.md.

---

## The Long-Term Mindset

The most common mistake is treating open source contributions as a one-time event — something you do to fill a resume line before an application deadline.

The engineers who build genuine reputations in open source communities are the ones who show up consistently over time. They review other people's PRs. They help new contributors navigate the codebase. They file thoughtful issues when they find bugs, even when they don't have time to fix them.

> Open source is not a transaction. It's membership in a community. The value compounds over years, not weeks.

The skill of working inside someone else's codebase, understanding their constraints, communicating your reasoning clearly in writing — that's one of the most valuable engineering skills that exists. Open source is one of the best places to develop it.
