---
{
  "title": "Building Realtime Features Without Making the UI Chaotic",
  "summary": "Deciding which live updates deserve attention, and which should stay silent.",
  "date": "2025-10-02",
  "tags": ["Realtime", "Frontend", "Socket.io", "UX"],
  "cover": { "lead": "Realtime features", "name": "Without the Chaos", "accent": "Chaos", "pop": "#0B84D8" }
}
---

Realtime features are exciting to build because they make software feel alive.

They are also extremely easy to overdo. When every event creates motion, every update changes the layout, and the page is constantly demanding the user's attention, the experience becomes exhausting. A good realtime UI should feel alive without being chaotic.

I've been thinking about this distinction a lot while building a realtime chat and collaboration feature. Here's what I've learned about the difference between realtime that helps and realtime that hurts.

## Information Priority

The first design decision in any realtime feature is: **what deserves attention, and what doesn't?**

Not all events are equal. Most should be silent or nearly silent. Very few should actively interrupt.

### A Priority Framework

| Event Type | Priority | UI Treatment |
|---|---|---|
| New message in active conversation | Urgent | Appear immediately, scroll into view |
| Unread count update | Medium | Update badge, no animation |
| Typing indicator | Low | Subtle fade in/out, small size |
| Presence update (online/offline) | Very low | Quiet dot color change |
| Background sync | None | Completely invisible |
| Read receipt update | None | Silent state update |

This table forces a useful question for every new event: where does this belong? Most events end up lower in the priority list than initially assumed.

> The best realtime UI is the one where the user can focus on their work, and the interface surfaces information *when needed* — not whenever it becomes available.

---

## Stable Layouts Under Dynamic Data

Realtime data causes layout shifts. This is one of the most common sources of user frustration in chat and collaboration apps.

You're reading a message. A new one arrives above it. Your position jumps. Or an avatar appears in a presence indicator, shifting the layout by 32px. Or a notification banner pushes everything down.

### Preventing Layout Shift

**Reserve space for dynamic elements.** Don't let an avatar's appearance change the size of a container.

**Don't anchor the scroll to the bottom automatically.** Only auto-scroll to a new message if the user was already at the bottom. If they've scrolled up to read history, leave them there.

```ts
function shouldAutoScroll(container: HTMLElement): boolean {
  const threshold = 100 // pixels from bottom
  const distanceFromBottom =
    container.scrollHeight - container.scrollTop - container.clientHeight
  return distanceFromBottom < threshold
}

// Only scroll when user is near the bottom
socket.on('new-message', (message) => {
  addMessage(message)
  if (shouldAutoScroll(chatContainer)) {
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' })
  }
})
```

**Use CSS `contain` for expensive realtime regions.** This limits layout recalculations to the element that actually changed.

---

## Optimistic UI

Optimistic UI makes a product feel significantly faster. When the user sends a message, showing it immediately — before the server confirms — eliminates the perceived latency of the round trip.

But optimistic UI without a proper failure path is dangerous. If the message doesn't arrive on the server, it should not silently disappear from the user's screen.

### The Pattern That Works

```ts
type MessageStatus = 'pending' | 'sent' | 'failed'

interface OptimisticMessage {
  id: string          // local temp ID
  content: string
  status: MessageStatus
  retryFn?: () => void
}

// On send:
const tempId = crypto.randomUUID()
addMessage({ id: tempId, content, status: 'pending' })

try {
  const confirmed = await sendMessage(content)
  replaceMessage(tempId, { ...confirmed, status: 'sent' })
} catch {
  updateMessageStatus(tempId, 'failed')
  // Show retry button — NEVER silently discard
}
```

Pending messages should look visually distinct but not alarming — a muted opacity works well. Failed messages should show a clear retry action.

**Rule: never silently lose user input.** This is the single most important rule in optimistic UI design.

---

## Connection State Management

Realtime apps have a state that static apps don't: the connection itself.

Users need to know when the connection is healthy, when it's struggling, and when they're offline. But connection state should be visible, not dramatic.

### Connection State Design

| State | What the UI Shows |
|---|---|
| Connected | Nothing (normal state) |
| Reconnecting | Small banner: "Reconnecting..." |
| Offline | Clear banner: "You're offline. Changes will sync when reconnected." |
| Failed to send | Message shows retry button, no global alert |
| Reconnected | Brief success banner that fades automatically |

```ts
socket.on('connect', () => setConnectionState('connected'))
socket.on('disconnect', () => setConnectionState('reconnecting'))
socket.on('reconnect_failed', () => setConnectionState('offline'))

// Auto-hide the "reconnected" banner after 3 seconds
if (previousState === 'reconnecting' && currentState === 'connected') {
  showReconnectedBanner()
  setTimeout(hideReconnectedBanner, 3000)
}
```

---

## Presence Without Noise

Presence — knowing who else is in the same space — can be genuinely useful. It can also become noise if every join and leave triggers a visible notification.

### Presence UX Rules

- Show who is present as a persistent, quiet indicator (avatar list)
- **Don't** show a notification when someone joins or leaves unless the context is a live meeting
- **Do** show typing indicators in messaging, but make them subtle and auto-expire
- **Don't** show presence for background system users or bots

```ts
// Typing indicators should auto-expire
const TYPING_TIMEOUT = 3000

const typingTimers = new Map<string, NodeJS.Timeout>()

socket.on('user-typing', ({ userId }) => {
  setTyping(userId, true)

  // Clear previous timer
  clearTimeout(typingTimers.get(userId))

  // Auto-expire if no new typing event
  typingTimers.set(userId, setTimeout(() => {
    setTyping(userId, false)
  }, TYPING_TIMEOUT))
})
```

---

## Testing Realtime Features

Realtime code is harder to test than standard request/response code. Network conditions are unpredictable. Race conditions appear in production that never appeared in development.

### What to Test

- Message delivery under slow network conditions (throttle in DevTools)
- Reconnection behavior after a dropped connection
- Optimistic rollback when the server rejects a message
- Behavior when multiple tabs are open simultaneously
- Layout stability when many events arrive in quick succession

For integration tests, I use an in-memory socket server that can simulate delays, drops, and reconnections controllably.

---

## The Goal of Realtime UI

The best realtime UI feels predictable.

It updates quickly, but it doesn't surprise the user. It keeps the page stable, preserves reading position, and only asks for attention when the user actually needs to act on something.

When realtime is done well, users don't notice it. The app just feels fast and responsive.

When it's done poorly, users feel like the app is fighting them for attention.
