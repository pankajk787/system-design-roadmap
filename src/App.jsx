import { useMemo, useState } from 'react'
import { PHASES, TRACKS, RESOURCES } from './data.js'
import { usePersistentProgress, clearPersistedProgress } from './usePersistentProgress.js'
import { getPhaseStats, getPhaseStatus } from './progress.js'
import StatusBar from './components/StatusBar.jsx'
import PhaseCard from './components/PhaseCard.jsx'

export default function App() {
  const [progress, setProgress] = usePersistentProgress()
  const [filter, setFilter] = useState('all')
  const [expandedIds, setExpandedIds] = useState(() => new Set([1]))

  const overall = useMemo(() => {
    let total = 0
    let completed = 0
    PHASES.forEach((phase) => {
      const stats = getPhaseStats(phase, progress)
      total += stats.total
      completed += stats.completed
    })
    return { total, completed }
  }, [progress])

  function toggleItem(key) {
    setProgress((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function toggleAllInPhase(phaseId, value) {
    const phase = PHASES.find((p) => p.id === phaseId)
    if (!phase) return
    setProgress((prev) => {
      const next = { ...prev }
      phase.groups.forEach((group, gIdx) => {
        group.items.forEach((_, iIdx) => {
          next[`${phaseId}:${gIdx}:${iIdx}`] = value
        })
      })
      return next
    })
  }

  function toggleExpand(phaseId) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(phaseId)) next.delete(phaseId)
      else next.add(phaseId)
      return next
    })
  }

  function handleReset() {
    const ok = window.confirm(
      'Reset all progress? This clears every checked item and cannot be undone.'
    )
    if (!ok) return
    clearPersistedProgress()
    setProgress({})
  }

  const visiblePhases = useMemo(() => {
    if (filter === 'all') return PHASES
    return PHASES.filter((phase) => getPhaseStatus(getPhaseStats(phase, progress)) === filter)
  }, [filter, progress])

  const tracksWithPhases = useMemo(() => {
    return TRACKS.map((track) => ({
      ...track,
      phases: visiblePhases.filter((p) => p.track === track.id),
    })).filter((track) => track.phases.length > 0)
  }, [visiblePhases])

  return (
    <div className="app">
      <StatusBar
        phases={PHASES}
        progress={progress}
        overall={overall}
        filter={filter}
        onFilterChange={setFilter}
        onReset={handleReset}
      />

      <main className="main">
        {tracksWithPhases.length === 0 && (
          <p className="empty-state">No phases match this filter yet.</p>
        )}

        {tracksWithPhases.map((track) => (
          <section className="track-section" key={track.id} style={{ '--track-color': track.color }}>
            <div className="track-header">
              <span className="track-bar" />
              <h2>{track.name}</h2>
            </div>
            <div className="track-phases">
              {track.phases.map((phase) => (
                <PhaseCard
                  key={phase.id}
                  phase={phase}
                  trackColor={track.color}
                  progress={progress}
                  expanded={expandedIds.has(phase.id)}
                  onToggleExpand={() => toggleExpand(phase.id)}
                  onToggleItem={toggleItem}
                  onToggleAll={toggleAllInPhase}
                />
              ))}
            </div>
          </section>
        ))}

        <section className="resources">
          <div className="resources-grid">
            <div>
              <h3>Books</h3>
              <ul>
                {RESOURCES.books.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
            <div>
              <h3>Channels</h3>
              <ul>
                {RESOURCES.channels.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h3>Suggested 6-month plan</h3>
              <ul>
                {RESOURCES.monthPlan.map((m) => (
                  <li key={m.month}><span className="month-tag">M{m.month}</span> {m.focus}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <footer className="footer">
          Progress is saved automatically to this browser's local storage on this device.
        </footer>
      </main>
    </div>
  )
}
