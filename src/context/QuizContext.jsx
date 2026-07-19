import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { STORAGE_KEYS, getItem, setItem } from '../utils/storage'

const QuizContext = createContext(null)

export function QuizProvider({ children }) {
  const [theme, setTheme] = useState(() => getItem(STORAGE_KEYS.THEME, 'light'))
  const [leaderboard, setLeaderboard] = useState(() => getItem(STORAGE_KEYS.LEADERBOARD, []))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    setItem(STORAGE_KEYS.THEME, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  }, [])

  const addLeaderboardEntry = useCallback((entry) => {
    setLeaderboard((prev) => {
      const next = [...prev, entry].sort((a, b) => b.percentage - a.percentage)
      setItem(STORAGE_KEYS.LEADERBOARD, next)
      return next
    })
  }, [])

  return (
    <QuizContext.Provider
      value={{ theme, toggleTheme, leaderboard, addLeaderboardEntry }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const ctx = useContext(QuizContext)
  if (!ctx) throw new Error('useQuiz must be used within QuizProvider')
  return ctx
}
