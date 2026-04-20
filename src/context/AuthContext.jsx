import React, { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

const USERS = [
  { email: 'admin@orbit.com', password: 'orbit2024', name: 'Admin Orbit', role: 'Administrador' },
  { email: 'ana@orbit.com', password: '123456', name: 'Ana Silva', role: 'Analista' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = sessionStorage.getItem('orbit_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const login = useCallback((email, password) => {
    const found = USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (found) {
      const userData = { email: found.email, name: found.name, role: found.role }
      setUser(userData)
      sessionStorage.setItem('orbit_user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, error: 'E-mail ou senha inválidos.' }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    sessionStorage.removeItem('orbit_user')
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
