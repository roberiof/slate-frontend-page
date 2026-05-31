import type { Note } from '../data'
import { NoteCard } from './NoteCard'
import { EmptyState } from './EmptyState'

interface Props {
  notes: Note[]
}

export function NotesFeed({ notes }: Props) {
  return (
    <section className="feed" aria-label="Recent notes">
      <h2 className="feed__heading">Notes</h2>
      {notes.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="feed__list">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </section>
  )
}
