import type { TimelineEntry } from '../data'

type TimelineProps = {
  items: TimelineEntry[]
}

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.title} className="timeline__item">
          {item.badge ? (
            <div className="timeline__header">
              <h3>{item.title}</h3>
              <span className={item.badge.muted ? 'badge badge--muted' : 'badge'}>
                {item.badge.label}
              </span>
            </div>
          ) : (
            <h3>{item.title}</h3>
          )}
          <p className="muted">{item.details}</p>
          {item.description && <p>{item.description}</p>}
        </li>
      ))}
    </ol>
  )
}