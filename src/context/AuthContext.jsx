import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../lib/api.js'

const AuthContext = createContext(null)
const TOKEN_KEY = 'mirayae_token'

const getStoredToken = () => {
  if (typeof window === 'undefined') {
    return ''
  }
  return window.localStorage.getItem(TOKEN_KEY) || ''
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    apiRequest('/api/auth/me', { token })
      .then((data) => setUser(data.user))
      .catch(() => {
        setToken('')
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(TOKEN_KEY)
        }
      })
      .finally(() => setLoading(false))
  }, [token])

  const login = async (email, password) => {
    const data = await apiRequest('/api/auth/login', { method: 'POST', body: { email, password } })
    setToken(data.token)
    setUser(data.user)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(TOKEN_KEY, data.token)
    }
    return data
  }

  const register = async (name, email, password) => {
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: { name, email, password },
    })
    setToken(data.token)
    setUser(data.user)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(TOKEN_KEY, data.token)
    }
    return data
  }

  const logout = () => {
    setToken('')
    setUser(null)
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(TOKEN_KEY)
    }
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
      isAuthenticated: Boolean(user),
    }),
    [user, token, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
