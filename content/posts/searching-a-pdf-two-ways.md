---
{
  "title": "Searching a PDF Two Ways at Once",
  "summary": "Searching by meaning is clever. It also can't find the exact word you typed.",
  "date": "2026-12-25",
  "tags": ["AI", "RAG", "StudyFlow"],
  "series": { "name": "Inside my projects", "part": 3 },
  "cover": { "lead": "Searching a PDF", "name": "Two Ways at Once", "accent": "Two Ways", "pop": "#3D5AFE" }
}
---
Everyone building RAG starts the same way.

Split the PDF. Turn the pieces into numbers. Find the closest ones. Send them to the model.

It works beautifully in the demo. Then a student types `SM-2`.

## The search that knew too much

StudyFlow answers questions about your own notes.

Ask "why do I forget what I read?" and searching by meaning is brilliant. It finds the paragraph on memory even if the word "forget" is never used.

Now ask "what is SM-2?".

SM-2 is the name of a review algorithm. It does not mean much on its own. So the search returns something about studying in general.

**Close in meaning. Useless as an answer.**

## The old way was not wrong

Keyword search is decades old. It has no idea what you mean.

But if you type `SM-2`, it finds `SM-2`.

| You ask | Meaning search | Keyword search |
|---|---|---|
| Why do I forget things? | Great | Poor |
| What is SM-2? | Poor | Great |
| How does SM-2 stop me forgetting? | Half of it | Half of it |

The third row is how people actually talk.

## Use both

So StudyFlow scores every piece twice.

1. MongoDB Atlas finds at least 30 pieces that are close in meaning
2. Each one gets a keyword score, based on BM25
3. Exact phrases and names like `JWT` get a bonus
4. The two are added: 65% meaning, 35% words

```diagram One question, scored twice
Your question -> The closest 30 pieces -> Meaning score
The closest 30 pieces -> Word score
Meaning score -> One score: 65%
Word score -> One score: 35%
One score -> The best six, with pages
```

```ts
const score = 0.65 * meaning + 0.35 * words
if (score < 0.3) return null // a weak answer is worse than none
```

The best six go to the model, each with its page number.

## Why the page number matters most

A student will not check your cosine similarity.

They will check page 12.

> If the answer can't point to where it came from, it is just a confident stranger.

Every piece remembers its page from the moment the PDF is split. Try adding that later and you will rebuild everything. I would do it first, every time.

## What is still wrong with it

I will be honest about two things.

**The keywords only re-order.** They score what the meaning search already found. If the right paragraph never made the first 30, no keyword can save it. Both searches should run separately, then be merged.

**65/35 is a judgement.** It felt right. That is not evidence. It needs a set of real questions with known answers, and a number at the end.

If you take one thing from this: before you tune your search, write down twenty questions and the right page for each.

I should have started there.
