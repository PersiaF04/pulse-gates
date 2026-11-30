import type { CheckIn } from '../src/contracts'

export const TODAY = '2026-03-10'
export const fixtures: CheckIn[] = [
  { id: 'a', day: TODAY, person: 'Ana', did: 'Shipped login', next: 'Docs', blocked: '', mood: 4, helpers: [] },
  { id: 'b', day: TODAY, person: 'Ben', did: 'API spike', next: 'Tests', blocked: 'Need staging key', mood: 2, helpers: ['Ana'] },
  { id: 'c', day: '2026-03-09', person: 'Ana', did: 'Design review', next: 'Login', blocked: '', mood: 5, helpers: [] },
]
