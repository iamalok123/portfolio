---
{
  "title": "How I Approach LeetCode Without Burning Out",
  "summary": "A lighter weekly system: fewer new problems, more review, and re-solving from scratch.",
  "date": "2026-04-18",
  "tags": ["DSA", "C++", "LeetCode", "Habits"],
  "series": { "name": "Learning by solving", "part": 1 },
  "cover": { "lead": "LeetCode without", "name": "Burning Out", "accent": "Burning", "pop": "#E06C00" }
}
---

Competitive programming rewards consistency more than intensity. The difficult part is building a rhythm that survives exams, projects, internship applications, and real life — without turning practice into something you dread.

I've gone through multiple cycles of grinding hard, burning out, dropping off for weeks, then rebuilding from scratch. The version of my system that finally stuck is lighter, more deliberate, and significantly less exhausting.

## My Core Belief About Practice

Before the system, the belief.

More problems solved does not mean more skill gained. The relationship between problem count and improvement is not linear — it depends almost entirely on what you do *between* attempts.

> A problem you truly understand is worth ten problems you pattern-matched your way through. The first builds a mental model. The second builds a false sense of familiarity.

This realization changed how I practice. I stopped chasing streaks and started chasing understanding.

---

## The System

My weekly system has four components:

- **Pattern practice** — new problems grouped by the idea behind them
- **Review sessions** — revisiting problems I failed or got only partially right
- **Notes maintenance** — short written explanations of what I learned
- **Re-solve sessions** — solving past problems from scratch without looking

None of these are optional. Each one does something the others don't.

### Why Each Component Exists

Pattern practice builds new knowledge. Review sessions test whether the knowledge actually stuck. Notes force you to articulate what you understood — which often reveals what you only *thought* you understood. Re-solving exposes the difference between remembering a solution and being able to produce one under pressure.

---

## Pattern Before Problem

When I study a topic, I group problems by the underlying idea, not by difficulty tag.

For sliding window, the pattern looks like this:

```cpp
// The pattern — not a specific problem, but the shape of the solution
int best = 0;
int left = 0;

for (int right = 0; right < n; right++) {
  // expand window by including nums[right]
  while (!isValid(left, right)) {
    // shrink window from the left
    left++;
  }
  best = max(best, right - left + 1);
}
```

Once I know this shape, variations feel less mysterious. The question becomes: what's my validity condition? How do I track window state? Those are answerable once the pattern is visible.

### Pattern Reference

| Pattern | Typical Problem Type | Key Insight |
|---|---|---|
| Sliding Window | Subarray/substring with constraint | Maintain a valid window, shrink when invalid |
| Two Pointers | Sorted array, pair sums | Move pointers based on comparison |
| Binary Search on Answer | Min/max with feasibility check | Binary search over the answer space |
| Monotonic Stack | Next greater element, span | Maintain order invariant while processing |
| BFS Level Order | Shortest path, level-by-level | Use queue, process by layer |
| Union-Find | Connected components | Track parents, union by rank |
| DP 1D/2D | Optimize over choices | State, transitions, base cases |

Knowing these patterns doesn't make problems trivial. But it gives you a starting hypothesis every time — and that's worth a lot under contest pressure.

---

## Review Days Are Where Growth Happens

Most people treat review as optional. In my system, review days are non-negotiable.

If I solve a problem once and never revisit it, I usually remember the *feeling* of the solution but not the reasoning. When I revisit after a few days, I can see whether the pattern actually stuck.

### What I Write After Every Failure

For every problem I fail to solve cleanly, I write a short note:

- What was the key observation I missed?
- Which constraint mattered most and how did it shape the solution?
- What pattern would have revealed the answer earlier?
- What bug did I introduce during implementation and why?

These notes are a personal database of where my thinking breaks down.

```text
// Example note (abbreviated)
Problem: Longest Subarray with Sum <= K
Missed: negative numbers mean shrinking the window doesn't reduce sum.
The classic sliding window breaks here. Need prefix sums + monotonic deque.
Bug: forgot to handle empty subarray case when all elements > K.
Pattern: prefix sum + deque, NOT sliding window.
```

---

## Managing Burnout

Burnout usually doesn't come from solving too many problems. It comes from grinding without direction, or from treating every session like a performance test.

Some sessions are for hard problems. Some sessions are for review. Both count equally in my system.

### What Sustainable Practice Looks Like

I don't solve problems every single day. I aim for consistency over weeks and months, not streaks over consecutive days.

On low-energy days, I review instead of attempting new problems. On high-focus days, I tackle harder problems or contest-level questions. The system adapts to capacity instead of demanding the same output every day.

> I would rather solve fewer problems and understand them deeply than chase a daily streak that leaves me anxious. Consistency should create confidence, not dread.

---

## Contests

Contests expose weaknesses that practice doesn't.

In practice, I have unlimited time. In a contest, I need to decide in real time: continue on this problem, skip to the next, or cut losses and protect the score I already have. That pressure is a skill in itself.

### Time Allocation Strategy

My rough allocation in a 2-hour contest with 4 problems:

| Problem | Target Time | Action If Stuck |
|---|---|---|
| P1 (easy) | 8–12 min | Finish, move on |
| P2 (medium) | 20–30 min | Sketch approach first, code after |
| P3 (hard) | 40–55 min | Spend most time here if P1/P2 done |
| P4 (hardest) | Remaining | Attempt partial score if possible |

This isn't rigid. But having a mental budget prevents spending 90 minutes on one problem and leaving easy points on the table.

### Upsolving After Contests

After the contest, I upsolve only problems that teach a reusable idea.

Not every missed problem deserves equal time. I prioritize problems where I had the right general approach but made an implementation error (high learning value), or where the key insight was something I'd clearly see again in a different problem.

---

## The Honest Goal

I don't practice LeetCode to collect a badge count.

I practice because real interviews, real systems, and real deadlines require you to think clearly under pressure. The problems are a training environment, not the destination.

The goal is to become the kind of engineer who can look at an unfamiliar problem, find the structure in it, and build toward a solution with confidence.

That skill is built slowly, through consistent deliberate practice — not through grinding yourself into exhaustion before an interview.
