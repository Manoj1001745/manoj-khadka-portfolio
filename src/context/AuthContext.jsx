import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'
import { apiErrorMessage, setStoredToken, getStoredToken } from '../services/apiClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(getStoredToken())
  const [isBootstrapping, setIsBootstrapping] = useState(true)

  const isAuthenticated = Boolean(token)

  const bootstrap = useCallback(async () => {
    if (!token) {
      setUser(null)
      setIsBootstrapping(false)
      return
    }

    try {
      const data = await authService.me()
      setUser(data?.data || null)
    } catch {
      setStoredToken('')
      setToken('')
      setUser(null)
    } finally {
      setIsBootstrapping(false)
    }
  }, [token])

  useEffect(() => {
    bootstrap()
  }, [bootstrap])

  const login = useCallback(async ({ email, password }) => {
    const res = await authService.login(email, password)
    const nextToken = res?.token || ''
    if (!nextToken) throw new Error('Login did not return a token')

    setStoredToken(nextToken)
    setToken(nextToken)

    const meRes = await authService.me()
    setUser(meRes?.data || null)

    return res
  }, [])

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // ignore
    }
    setStoredToken('')
    setToken('')
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated,
      isBootstrapping,
      login,
      logout,
      setAuthErrorFromApi: (err) => apiErrorMessage(err),
    }),
    [user, token, isAuthenticated, isBootstrapping, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
