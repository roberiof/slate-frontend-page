import type { Note } from '../data'
import { relativeDate } from '../lib/format'

interface Props {
  note: Note
}

export function NoteCard({ note }: Props) {
  return (
    <article className="note">
      <a className="note__link" href={`#${note.id}`}>
        <h3 className="note__title">{note.title}</h3>
        <p className="note__snippet">{note.snippet}</p>
      </a>
      <div className="note__meta">
        <time className="note__date" dateTime={note.date}>
          {relativeDate(note.date)}
        </time>
        {note.tags.length > 0 && (
          <ul className="note__tags">
            {note.tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
