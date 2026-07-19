import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEYS, getItem, setItem, removeItem } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getItem(STORAGE_KEYS.USER, null))

  useEffect(() => {
    if (user) setItem(STORAGE_KEYS.USER, user)
  }, [user])

  function login({ name, email }) {
    const profile = { name: name.trim(), email: email.trim().toLowerCase() }
    setItem(STORAGE_KEYS.USER, profile)
    setUser(profile)
    return profile
  }

  function logout() {
    removeItem(STORAGE_KEYS.USER)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
