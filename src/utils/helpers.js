// Small, dependency-free helpers shared across the app.

export function shuffleArray(input) {
  const arr = [...input]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 100000)}`
}

export function formatSeconds(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
  const s = Math.round(totalSeconds % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function computeGrade(percentage) {
  if (percentage >= 90) return 'A+'
  if (percentage >= 80) return 'A'
  if (percentage >= 70) return 'B'
  if (percentage >= 60) return 'C'
  if (percentage >= 50) return 'D'
  return 'F'
}

export function isPassing(percentage) {
  return percentage >= 50
}

export function motivationalMessage(percentage) {
  if (percentage >= 90) return 'Outstanding work — that is top-tier mastery.'
  if (percentage >= 70) return 'Great job! A little more polish and you are unstoppable.'
  if (percentage >= 50) return 'Solid pass — review the misses and try again for a higher score.'
  return 'Do not worry — every attempt sharpens the next one. Give it another go.'
}

export function initials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}
