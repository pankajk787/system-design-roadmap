import { useState, useEffect, useRef } from 'react'

const STORAGE_KEY = 'sysdesign-roadmap:v1'

/**
 * Loads progress (a map of itemKey -> boolean) from localStorage once on
 * mount, and writes it back on every change. Falls back to an empty object
 * if localStorage is unavailable or the stored value is corrupt.
 */
export function usePersistentProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  const hydrated = useRef(true)

  useEffect(() => {
    if (!hydrated.current) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Storage full or disabled — progress just won't persist this session.
    }
  }, [progress])

  return [progress, setProgress]
}

export function clearPersistedProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* no-op */
  }
}
