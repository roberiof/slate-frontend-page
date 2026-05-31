export function EmptyState() {
  return (
    <div className="empty">
      <span className="empty__mark" aria-hidden="true">
        —
      </span>
      <p className="empty__title">No public notes yet</p>
      <p className="empty__sub">When Maya publishes a note, it will appear here.</p>
    </div>
  )
}
