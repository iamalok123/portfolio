---
{
  "title": "Nobody Is Watching at 2 AM",
  "summary": "What a post scheduler taught me about the failures no one is awake to see.",
  "date": "2026-12-25",
  "tags": ["Engineering", "Backend", "Social AI"],
  "series": { "name": "Inside my projects", "part": 1 },
  "cover": { "lead": "Nobody is watching at", "name": "2 AM", "pop": "#5B4BE0" }
}
---
A button is easy.

Somebody clicks it. It fails. They see the error and click again.

A scheduler has nobody. The post goes out at 2 AM, or it doesn't, and the person finds out at breakfast.

## Three failures that look the same

Social AI sends one post to five networks. On a bad night:

- X accepts it
- Instagram times out
- LinkedIn says your login has expired

Every one of those arrives in the code as "it failed" or "it didn't".

The lazy fix is `retry(3)`. Look at what that does:

- X was fine, so now it is posted twice
- Instagram might recover, so retrying helps
- LinkedIn will say no forever

**Same word, three different problems.**

## Sort the failure before you handle it

So the scheduler asks one question first. Can time fix this?

| What happened | Can time fix it? | What to do |
|---|---|---|
| Timeout | Yes | Try again |
| Rate limit | Yes | Try again, later |
| Expired login | No | Disconnect, ask for a new sign-in |
| Already sent | Nothing to fix | Leave it alone |

```diagram Sort the failure first, then handle it
A network fails -> Can time fix this?
Can time fix this? -> Wait 2, 4, 8 minutes: yes
Can time fix this? -> Ask for a new sign-in: no
```

Retries wait 2 minutes, then 4, then 8. If a network is struggling, hammering it every second makes you part of the problem.

Each network's result is stored on its own. If three out of five worked, the post says so. It does not pretend.

## Two servers, one post

Run two copies of the app and both wake up at 2 AM. Both see a post that is due. Both send it.

The fix is to claim it first, in a single database step:

```ts
const post = await Post.findOneAndUpdate(
  { _id: id, status: 'scheduled' },
  { status: 'publishing', startedAt: new Date() },
)
if (!post) return // the other server got it
```

The database only lets one of them win. The other one gets nothing and moves on.

## The post that was "publishing" forever

Then I found the gap in my own fix.

A server claims a post. It marks it `publishing`. Then it restarts.

The post is now stuck. It is not scheduled, so nobody picks it up. It is not sent, so nobody sees it. It just says "publishing". Forever.

Now anything that has been publishing for more than 15 minutes goes back in the queue.

> Every "in progress" state needs an answer to one question: what if nobody comes back?

## The hole that is still there

If the server dies *after* the network accepts the post but *before* I write that down, the rescue will send it again.

To close that, every send needs a unique key the other side can recognise. Not all of them support it.

I would rather tell you that than call it bulletproof.

You can [make each network fail yourself in the lab](/lab#retry) and watch what the scheduler does.
