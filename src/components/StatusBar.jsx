import { getPhaseStats, getPhaseStatus } from '../progress.js'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'In progress' },
  { id: 'done', label: 'Operational' },
  { id: 'queued', label: 'Queued' },
]

export default function StatusBar({
  phases,
  progress,
  overall,
  filter,
  onFilterChange,
  onReset,
}) {
  const pct = overall.total ? Math.round((overall.completed / overall.total) * 100) : 0

  return (
    <header className="status-bar">
      <div className="status-bar-top">
        <div className="status-bar-title">
          <span className="prompt">system://</span>senior-engineer-readiness
        </div>
        <button className="reset-btn" onClick={onReset}>Reset progress</button>
      </div>

      <div className="status-bar-main">
        <div className="status-pct">{pct}%</div>
        <div className="status-bar-mid">
          <div className="status-readout">
            {pct === 100 ? 'FULLY OPERATIONAL' : pct === 0 ? 'NOT STARTED' : 'BUILD IN PROGRESS'}
            <span className="status-sub"> — {overall.completed} / {overall.total} topics checked off</span>
          </div>
          <div className="segment-rail" role="img" aria-label={`${pct}% complete across ${phases.length} phases`}>
            {phases.map((phase) => {
              const stats = getPhaseStats(phase, progress)
              const status = getPhaseStatus(stats)
              return (
                <span
                  key={phase.id}
                  className={`segment seg-${status}`}
                  title={`Phase ${phase.id}: ${phase.title}`}
                />
              )
            })}
          </div>
        </div>
      </div>

      <div className="status-bar-bottom">
        <div className="legend">
          <span className="legend-item"><span className="dot dot-queued" /> queued</span>
          <span className="legend-item"><span className="dot dot-active" /> in progress</span>
          <span className="legend-item"><span className="dot dot-done" /> operational</span>
        </div>
        <div className="filters" role="tablist" aria-label="Filter phases by status">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => onFilterChange(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
