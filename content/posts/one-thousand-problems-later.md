---
{
  "title": "1,000 Problems Later",
  "summary": "Most of them I have forgotten. These five ideas I still use.",
  "date": "2026-12-25",
  "tags": ["DSA", "C++", "LeetCode"],
  "series": { "name": "Learning by solving", "part": 2 },
  "cover": { "lead": "What stayed with me", "name": "1,000 Problems Later", "accent": "1,000", "pop": "#C77700" }
}
---
I have solved a little over 1,000 problems on LeetCode.

I could not tell you what most of them were.

That is fine. The problems were never the point. A few ideas were, and they kept coming back wearing different clothes.

These are five of them.

## 1. Throw away what can never win

**Sliding Window Maximum.** Find the largest number in every window of size k.

The slow way looks at every number in every window. The fast way notices something.

If a newer number is bigger than an older one, the older one is finished. It will leave the window first, and it is smaller. It can never be the answer again.

So delete it.

Half of optimisation is this. Not doing the work faster. Noticing which work can't matter.

You can [step through it here](/lab#window).

## 2. Search for the answer, not the solution

**Split Array Largest Sum.** Cut an array into k parts so the largest part is as small as possible.

The instinct is to look for where to cut.

Wrong question. Guess the answer instead. "Can every part stay under 20?" That is easy to check. If 20 works, 21 works too.

Yes, yes, yes, no, no, no. That is a sorted list. Binary search it.

> When you can't find the answer, ask whether you could recognise it.

## 3. Shortest doesn't mean smallest total

**Swim in Rising Water.** Cross a grid where the cost of a path is its *highest* cell.

It looks nothing like a map. It is Dijkstra anyway.

Dijkstra never needed distances. It needed one promise: going further can't make a path cheaper. The highest cell so far can only go up, so the promise holds.

Learn what an algorithm **needs**, not what it is usually shown with.

## 4. The lower wall decides

**Trapping Rain Water.** Bars of different heights. How much water stays?

Water over a bar depends on the lower of the two walls around it. So walk in from both sides, and always move the lower one. You already know everything about it.

No second array. No second pass. Just being clear about which fact decides.

## 5. Try, and take it back

**N-Queens.** Place queens so none attack each other.

Place one. Go on. Stuck? Undo the last one and try the next square.

It sounds like brute force, and it is, but it quits early. One bad queen in row two saves you from every board that begins that way.

[Watch it change its mind](/lab#queens).

## What the number means

Not much, by itself.

I have written about [doing this without burning out](/blog/leetcode-without-burning-out). The short version: solve fewer new ones, and solve old ones again from nothing.

If you can explain a problem to somebody in two sentences, you have it. If you can only recognise the code, you have seen it.

Only one of those survives a new problem.
