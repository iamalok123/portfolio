// Shared with the form in the browser, which doesn't need the rest of lib/contact.ts.
export const MESSAGE_MAX = 4000
export type ContactErrors = Partial<Record<'name' | 'email' | 'message', string>>
