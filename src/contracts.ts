/** Local-calendar day, 'YYYY-MM-DD' in the user's timezone (never UTC). */
export type Day = string
export type Mood = 1 | 2 | 3 | 4 | 5
export interface CheckIn {
  id: string
  day: Day
  person: string
  did: string
  next: string
  blocked: string // empty string = not blocked
  mood: Mood
  helpers: string[] // names of people helping with the blocker
}
export type Draft = Omit<CheckIn, 'id' | 'day' | 'helpers'>

// Mutations resolve on success and reject on failure.
export interface BoardProps { entries: CheckIn[]; onHelp: (id: string, helper: string) => Promise<void> }
export interface CheckInFormProps { onSave: (draft: Draft) => Promise<void>; onCancel: () => void }
export interface HistoryProps { entries: CheckIn[]; today: Day }
export interface SummaryProps { entries: CheckIn[]; today: Day }
export interface StandupProps { entries: CheckIn[]; onClose: () => void }

// Storage module (localStorage-backed).
export type LoadEntries = () => CheckIn[]
export type SaveEntries = (entries: CheckIn[]) => void
// Board selectors: blockers first, then newest; pure functions.
export type SelectBoard = (entries: CheckIn[], today: Day) => CheckIn[]
export type SelectHistory = (entries: CheckIn[], today: Day, person?: string) => CheckIn[]

// Stable accessible labels used by components and tests.
export const LABELS = {
  addCheckIn: 'Add my check-in',
  person: 'Your name',
  did: 'What I did',
  next: "What's next",
  blocked: 'Blocker',
  mood: 'Mood',
  save: 'Save check-in',
  help: 'I can help',
  standup: 'Standup mode',
} as const
