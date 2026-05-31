import type { Streak } from '../data'

interface Props {
  streak: Streak
}

export function StreakPanel({ streak }: Props) {
  return (
    <section className="streak" aria-label="Writing activity">
      <div className="streak__head">
        <p className="streak__count">
          <span className="streak__num">{streak.current}</span> day streak
        </p>
        <p className="streak__best">best {streak.best}</p>
      </div>

      <div className="streak__grid" aria-hidden="true">
        {streak.days.map((level, i) => (
          <span key={i} className="streak__cell" data-level={level} />
        ))}
      </div>

      <p className="streak__legend">Last 14 days</p>
    </section>
  )
}
