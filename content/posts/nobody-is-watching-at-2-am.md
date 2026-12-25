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

Social AI sends one post to five networks, through a service called Zernio. On a bad night:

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

If nothing went out and time can fix it, the whole post is tried again. After 2 minutes, then 4, then 8. If a network is struggling, hammering it every second makes you part of the problem.

## When only some of them worked

Three out of five went out. Now what?

Trying the whole post again would repeat the three. So the scheduler stops, and says exactly that: **partly published**. Each network keeps its own result and its own reason.

Then a Retry button sends only the ones that failed. A person decides, because a person can see which ones matter.

```diagram What happens after a send
Send the post -> Did any network accept it?
Did any network accept it? -> Partly published: some did
Did any network accept it? -> Can time fix this?: none did
Can time fix this? -> Wait 2, 4, 8 minutes: yes
Can time fix this? -> Ask for a new sign-in: no
```

## Two servers, one post

Run two copies of the app and both wake up at 2 AM. Both see a post that is due. Both send it.

The fix is to claim it first, in a single database step:

```ts
const post = await Post.findOneAndUpdate(
  { _id: id, status: 'scheduled' },
  { $set: { status: 'publishing' } },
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

## The hole in the rescue

The rescue had a hole of its own.

Say the server dies *after* the post is accepted but *before* I write that down. Fifteen minutes later, the rescue sends it again.

The fix is a key. Make one, save it with the post, and only then send:

```ts
if (!post.publishKey) post.publishKey = randomUUID()
await post.save() // saved before sending, on purpose
await zernio.posts.createPost({ body, headers: { 'x-request-id': post.publishKey } })
```

The next attempt carries the same key. The other side recognises it and hands back the post it already has.

One case is left. If a network never says what happened, the scheduler gives up after a day and asks you to check your profile before posting again.

I would rather ask you to look than guess.

You can [make each network fail yourself in the lab](/lab#retry) and watch what the scheduler does.
