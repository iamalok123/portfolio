---
{
  "title": "Never Let the Model Do the Money Math",
  "summary": "The model reads the policy. Plain rules decide the number. Here is why.",
  "date": "2026-12-25",
  "tags": ["AI", "Engineering", "CareIQ"],
  "series": { "name": "Inside my projects", "part": 4 },
  "cover": { "lead": "Never let the model do", "name": "The Money Math", "accent": "Money", "pop": "#0A9A62" }
}
---
For the GE HealthCare hackathon I built CareIQ.

You upload your health insurance policy. It tells you which hospitals that policy will really cover.

The tempting version takes an afternoon. Give the model the policy. Give it the hospitals. Ask which is best.

I did not build that one.

## The room that changes the whole bill

Many health policies in India cap the room you can take.

Say the cap is ₹5,000 a day and you choose a room at ₹8,000. You might expect to pay the extra ₹3,000.

With some policies the insurer can cut its share of the **whole bill**, not only the room.

Most people learn this at the billing desk.

## What models are good at

Policies are written like this:

> Room rent, boarding and nursing expenses up to 1% of the basic sum insured per day, subject to a maximum of...

Every insurer words it differently. Writing rules to read that would take forever.

A model reads it well. So that is the model's job. Read the document, pull out the limits, show the original wording next to each one.

Then a person confirms it. Nothing is saved until they do.

## What models are not good at

Being the same twice.

Ask a model to rank three hospitals. Ask again. If the order changes, which one do you go to?

Now imagine explaining that to somebody's family.

So the score is plain code:

| What is checked | Points |
|---|---|
| Hospital is in your insurer's network | 40 |
| Room fits under your cap | 25 |
| Cost fits what is left of your cover | 15 |
| It has the department you need | 10 |
| It has critical care | 10 |

Same policy, same hospital, same number. Every time. And every point comes with a reason you can read.

```diagram The model reads, code decides
Your policy -> The model finds the limits -> You confirm them -> Plain code adds points -> Hospitals, ranked
```

## "I don't know" is an answer

This is the decision I like most.

What if we don't know whether a hospital is in your network?

Scoring it zero is wrong. Missing data is not bad news. Scoring it full is worse.

It gets 15 out of 40, and a note telling you to call before you go.

> A system that hides what it doesn't know is more dangerous than one that knows less.

It has a cost. An unlisted hospital can rank above a confirmed "no". I think that is the right side to be wrong on. You might not.

## The rule I use now

Let the model handle **language**. Let code handle **consequences**.

If a wrong answer would cost somebody money, sleep or health, it should come from something you can test.

You can [change the facts about a hospital](/projects/careiq) and watch where the points go.
