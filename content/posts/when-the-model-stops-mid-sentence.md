---
{
  "title": "When the Model Stops Mid-Sentence",
  "summary": "The model wrote eleven files and died on the twelfth. Here is how to keep the eleven.",
  "date": "2026-12-25",
  "tags": ["AI", "Engineering", "Zephyr"],
  "series": { "name": "Inside my projects", "part": 2 },
  "cover": { "lead": "When the model stops", "name": "Mid-Sentence", "accent": "Mid-", "pop": "#F2461B" }
}
---
Zephyr builds websites from a sentence.

You type "a site for my bakery". A model writes the whole React app. You watch it appear.

That is the demo. This post is about the other times.

## The reply that never ended

The model sends everything back as one long JSON reply. Every file, every line of code, inside one object.

Then it hits a token limit. Or your train enters a tunnel.

The reply ends like this:

```text
{"files":[{"path":"App.jsx","code":"..."},{"path":"Menu.jsx","code":"return <h1>Fresh bre
```

`JSON.parse` looks at that and throws. One missing bracket, and it rejects everything.

Even the files that were perfect.

**The user waited a minute, and got "invalid JSON".**

## Asking again is not a fix

The obvious answer is to retry.

- It costs another full wait
- It pays for the same files twice
- It can fail in exactly the same place

A retry makes sense when the failure was bad luck. A reply that is too long will be too long again.

So Zephyr repairs the reply it already has.

## How the repair works

Read the text one character at a time. Keep a list of everything that was opened and not closed.

When the text runs out, close that list in reverse order.

```ts
const open: string[] = []
for (const c of text) {
  if (inString) { /* only a quote can end it */ continue }
  if (c === '{') open.push('}')
  if (c === '[') open.push(']')
  if (c === '}' || c === ']') open.pop()
}
const repaired = text + (inString ? '"' : '') + open.reverse().join('')
```

That is the idea. The real one is longer and leans on a library called jsonrepair, because real replies are worse:

1. Models leave quotes unescaped inside the code they write
2. The cut can land in the middle of an escape, like a lone backslash
3. The cut can land inside a key, where closing the string gives you nonsense

> You are not parsing JSON any more. You are guessing what somebody was about to say.

## A repaired file is not a good file

This is the part that is easy to skip.

Closing the brackets makes the reply readable. It does not make it right. Half a component is still half a component.

So for a new site, Zephyr asks two questions after the repair:

- Does the main file actually return an interface?
- Does it import a file that never arrived?

If either answer is bad, the reply is not used and another model gets a turn. If nobody finishes the main file, the build stops and the credits go back.

```diagram A cut-off reply, from repair to answer
Reply cut in half -> Close what was left open -> Ask two questions
Ask two questions -> Build the site: both good
Ask two questions -> Give another model a turn: either bad
Give another model a turn -> Stop, return the credits: still no main file
```

Models also invent packages that do not exist. Every package Zephyr doesn't already know is looked up on npm before anything runs.

## What I would tell you

Do not treat the model like a function. A function returns or throws.

A model can return **most** of an answer. That is a third outcome, and your code needs a plan for it.

- Save each piece the moment it is complete
- Repair before you retry
- Check the result like a stranger wrote it, because one did

You can break the reply yourself in [the demo on the Zephyr page](/projects/zephyr). Drag the slider and see what survives.
