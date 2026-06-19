export function itemKey(phaseId, groupIdx, itemIdx) {
  return `${phaseId}:${groupIdx}:${itemIdx}`
}

export function getPhaseStats(phase, progress) {
  let total = 0
  let completed = 0
  phase.groups.forEach((group, gIdx) => {
    group.items.forEach((_, iIdx) => {
      total += 1
      if (progress[itemKey(phase.id, gIdx, iIdx)]) completed += 1
    })
  })
  return { total, completed }
}

export function getOverallStats(phases, progress) {
  let total = 0
  let completed = 0
  phases.forEach((phase) => {
    const stats = getPhaseStats(phase, progress)
    total += stats.total
    completed += stats.completed
  })
  return { total, completed }
}

export function getPhaseStatus({ total, completed }) {
  if (completed === 0) return 'queued'
  if (completed === total) return 'done'
  return 'active'
}

export const STATUS_LABEL = {
  queued: 'QUEUED',
  active: 'IN PROGRESS',
  done: 'OPERATIONAL',
}
