import { CheckIcon, ChevronIcon } from './Icons.jsx'
import { itemKey, getPhaseStats, getPhaseStatus, STATUS_LABEL } from '../progress.js'

export default function PhaseCard({
  phase,
  trackColor,
  progress,
  expanded,
  onToggleExpand,
  onToggleItem,
  onToggleAll,
}) {
  const stats = getPhaseStats(phase, progress)
  const status = getPhaseStatus(stats)
  const pct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0
  const allDone = stats.total > 0 && stats.completed === stats.total

  return (
    <div className={`phase-card status-${status}`} style={{ '--track-color': trackColor }}>
      <button
        className="phase-header"
        onClick={onToggleExpand}
        aria-expanded={expanded}
      >
        <span className="phase-chevron"><ChevronIcon open={expanded} /></span>
        <span className="phase-id">PHASE {String(phase.id).padStart(2, '0')}</span>
        <span className="phase-title">{phase.title}</span>
        <span className="phase-duration">{phase.duration}</span>
        <span className={`status-pill pill-${status}`}>{STATUS_LABEL[status]}</span>
        <span className="phase-count">{stats.completed}/{stats.total}</span>
      </button>

      <div className="phase-progress-rail" aria-hidden="true">
        <div className="phase-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      {expanded && (
        <div className="phase-body">
          <p className="phase-blurb">{phase.blurb}</p>

          <label className="mark-all-row">
            <span
              className={`checkbox ${allDone ? 'checked' : ''}`}
              role="checkbox"
              aria-checked={allDone}
              tabIndex={0}
              onClick={() => onToggleAll(phase.id, !allDone)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onToggleAll(phase.id, !allDone)
                }
              }}
            >
              <CheckIcon checked={allDone} />
            </span>
            mark entire phase complete
          </label>

          {phase.groups.map((group, gIdx) => (
            <div className="item-group" key={group.name}>
              <div className="group-name">{group.name}</div>
              <ul className="item-list">
                {group.items.map((item, iIdx) => {
                  const key = itemKey(phase.id, gIdx, iIdx)
                  const checked = Boolean(progress[key])
                  return (
                    <li key={key}>
                      <label className="item-row">
                        <span
                          className={`checkbox ${checked ? 'checked' : ''}`}
                          role="checkbox"
                          aria-checked={checked}
                          tabIndex={0}
                          onClick={() => onToggleItem(key)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault()
                              onToggleItem(key)
                            }
                          }}
                        >
                          <CheckIcon checked={checked} />
                        </span>
                        <span className={checked ? 'item-text done' : 'item-text'}>{item}</span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
