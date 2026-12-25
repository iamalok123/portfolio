export const formatDate = (iso: string, style: 'short' | 'long' = 'short') =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: style === 'long' ? 'long' : 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))
export const formatNumber = (n: number) => new Intl.NumberFormat('en-US').format(n)
