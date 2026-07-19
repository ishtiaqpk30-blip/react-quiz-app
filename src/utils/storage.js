// Centralized localStorage helpers so every feature reads/writes the same
// way and nothing silently breaks on malformed JSON.

export const STORAGE_KEYS = {
  USER: 'quizory_user',
  LEADERBOARD: 'quizory_leaderboard',
  THEME: 'quizory_theme',
  LAST_RESULT: 'quizory_last_result',
}

export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    /* no-op */
  }
}
