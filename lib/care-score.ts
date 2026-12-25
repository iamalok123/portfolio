// The point values CareIQ uses (backend/src/services/matchingEngine.ts).
export type CareInput = {
  network: 'cashless' | 'reimbursement' | 'unknown' | 'outside'
  roomFits: boolean
  costFits: boolean
  departments: boolean
  critical: boolean
}
export function careScore(i: CareInput) {
  return [
    { label: 'Insurance network', points: { cashless: 40, reimbursement: 30, unknown: 15, outside: 0 }[i.network], max: 40 },
    { label: 'Room within the policy limit', points: i.roomFits ? 25 : 5, max: 25 },
    { label: 'Cost within remaining cover', points: i.costFits ? 15 : 5, max: 15 },
    { label: 'Departments listed', points: i.departments ? 10 : 0, max: 10 },
    { label: 'Intensive care or emergency', points: i.critical ? 10 : 0, max: 10 },
  ]
}
