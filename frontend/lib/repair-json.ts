// A small version of the idea behind Zephyr's stream parser: read what arrived,
// remember what is still open, then close it in reverse order.
export type Repair = { files: { path: string; complete: boolean }[]; closed: string; text: string; ok: boolean }
type Reply = { files?: { path?: unknown; code?: unknown }[] }

/** The characters needed to finish `text`, and where its last finished object or list ends. */
function closers(text: string) {
  const open: string[] = []
  let inString = false
  let escaped = false
  let finished = 0
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inString) {
      if (escaped) escaped = false
      else if (c === '\\') escaped = true
      else if (c === '"') inString = false
    } else if (c === '"') inString = true
    else if (c === '{') open.push('}')
    else if (c === '[') open.push(']')
    else if (c === '}' || c === ']') { open.pop(); finished = i + 1 }
  }
  return { ending: (inString && !escaped ? '"' : '') + open.reverse().join(''), finished }
}

export function repairJson(partial: string): Repair {
  // Usually the first try works. If the cut fell inside a key, step back until it does.
  for (let end = partial.length; end > 0; end--) {
    const text = partial.slice(0, end)
    const { ending, finished } = closers(text)
    try {
      const value = JSON.parse(text + ending) as Reply
      const complete = (partial.slice(0, finished).match(/"code"\s*:/g) ?? []).length
      const files = (value.files ?? []).filter((f) => f?.path && typeof f.code === 'string').map((f, i) => ({ path: String(f.path), complete: i < complete }))
      return { files, closed: ending, text, ok: true }
    } catch { /* step back one character */ }
  }
  return { files: [], closed: '', text: '', ok: false }
}
