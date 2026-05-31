// Inline mock data for the Slate public profile. No backend.

export interface Profile {
  name: string
  role: string
  /** Intentionally optional — drives the initials-monogram fallback. */
  avatarUrl?: string
  bio: string
  handle: string
  joinedDate: string // ISO
  followers: number
  notesCount: number
}

export interface Streak {
  current: number
  best: number
  /** Last 14 days, oldest → newest. 0 = no activity, 1–3 = intensity. */
  days: number[]
}

export interface Note {
  id: string
  title: string
  snippet: string
  date: string // ISO
  tags: string[]
}

export const profile: Profile = {
  name: 'Maya Adeyemi',
  role: 'Design Lead at Northwind',
  // avatarUrl omitted on purpose to showcase the initials fallback.
  // Swap in a URL to see the image path: avatarUrl: 'https://…',
  bio: 'Writing in the open about product, type, and the slow craft of getting interfaces out of the way.',
  handle: 'maya',
  joinedDate: '2023-02-14',
  followers: 1284,
  notesCount: 47,
}

export const streak: Streak = {
  current: 12,
  best: 38,
  days: [2, 1, 0, 3, 2, 1, 1, 0, 2, 3, 1, 2, 2, 3],
}

export const notes: Note[] = [
  {
    id: 'n1',
    title: 'The quiet cost of fast',
    snippet:
      'Speed feels free until you notice what it traded away — the second draft, the slept-on decision, the paragraph you would have cut.',
    date: '2026-05-28',
    tags: ['craft', 'writing'],
  },
  {
    id: 'n2',
    title: 'Notes are not documents',
    snippet:
      'A document wants to be finished. A note only wants to be useful again later. Designing for the second is a different job entirely.',
    date: '2026-05-21',
    tags: ['product', 'notes'],
  },
  {
    id: 'n3',
    title:
      'On choosing a typeface for a product you will have to look at every single day for the next several years of your working life',
    snippet:
      'The exciting choice and the livable choice are rarely the same font. Pick the one that disappears.',
    date: '2026-05-14',
    tags: ['type', 'design'],
  },
  {
    id: 'n4',
    title: 'Hierarchy is a sentence',
    snippet:
      'Read your layout out loud. If the order it speaks in is not the order you meant, the problem is not the color.',
    date: '2026-05-06',
    tags: ['design', 'craft'],
  },
  {
    id: 'n5',
    title: 'Delete the third button',
    snippet:
      'Most screens have one job and two distractions. Restraint is just deciding which two to remove before anyone asks.',
    date: '2026-04-30',
    tags: ['product'],
  },
]

// Demo the empty state by importing `notesEmpty` instead of `notes` in App.tsx.
export const notesEmpty: Note[] = []
