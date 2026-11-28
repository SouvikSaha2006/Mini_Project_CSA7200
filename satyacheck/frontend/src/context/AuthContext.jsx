import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import api from '../utils/api'

const AuthContext = createContext(null)

const TOKEN_KEY = 'satyacheck_jwt_token'
const SESSION_KEY = 'satyacheck_session'

// Robust fallback accounts for instant login if backend is booting or unreachable
const DEMO_FALLBACK = [
  {
    id: 'admin-001',
    name: 'Rohit Chowdhury',
    email: 'chowdhuryrohit1011@gmail.com',
    password: 'Admin@123',
    role: 'admin',
    designation: 'Chief Electoral Officer',
    state: 'Maharashtra',
    avatar: 'RC',
  },
  {
    id: 'admin-002',
    name: 'System Admin',
    email: 'admin@satyacheck.in',
    password: 'Admin@SatyaCheck2026!',
    role: 'admin',
    designation: 'Chief Electoral Officer',
    state: 'Maharashtra',
    avatar: 'SA',
  },
  {
    id: 'analyst-001',
    name: 'Rahul Verma',
    email: 'analyst@eci.gov.in',
    password: 'Analyst@123',
    role: 'analyst',
    designation: 'Senior Forensic Analyst',
    state: 'Uttar Pradesh',
    avatar: 'RV',
  },
  {
    id: 'viewer-001',
    name: 'Souvik Saha',
    email: 'viewer@gmail.com',
    password: 'Viewer@123',
    role: 'viewer',
    designation: 'Citizen',
    state: 'Delhi',
    avatar: 'SS',
  },
]

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore session on mount
  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY)
      const storedSession = localStorage.getItem(SESSION_KEY)

      if (storedSession) {
        try {
          const parsed = JSON.parse(storedSession)
          if (parsed.user) {
            setUser(parsed.user)
          }
        } catch {}
      }

      if (storedToken) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
        if (api.defaults) {
          api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
        }

        // Validate token with backend /api/auth/me in background
        try {
          const res = await api.get('/auth/me', {
            headers: { Authorization: `Bearer ${storedToken}` },
            timeout: 3000,
          })
          if (res.data && typeof res.data === 'object' && res.data.email) {
            const freshUser = { ...res.data, token: storedToken }
            setUser(freshUser)
            localStorage.setItem(
              SESSION_KEY,
              JSON.stringify({ user: freshUser, expiresAt: Date.now() + 8 * 60 * 60 * 1000 })
            )
          }
        } catch (err) {
          if (err.response?.status === 401) {
            localStorage.removeItem(TOKEN_KEY)
            localStorage.removeItem(SESSION_KEY)
            delete axios.defaults.headers.common['Authorization']
            if (api.defaults) {
              delete api.defaults.headers.common['Authorization']
            }
            setUser(null)
          }
        }
      }
      setLoading(false)
    }

    restoreSession()
  }, [])

  const login = async (email, password) => {
    let sessionUser = null
    const cleanEmail = (email || '').trim().toLowerCase()

    // 1. Try real backend authentication with a short timeout
    try {
      const res = await api.post('/auth/login', { email: cleanEmail, password }, { timeout: 3000 })
      const data = res.data
      const token = data?.access_token || data?.token

      if (!data || typeof data !== 'object' || !token) {
        const fallbackErr = new Error('Backend unavailable')
        fallbackErr.isBackendUnavailable = true
        throw fallbackErr
      }

      sessionUser = {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
        designation: data.designation,
        state: data.state,
        avatar: data.avatar,
        lastLogin: data.lastLogin || new Date().toISOString(),
        token,
      }

      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      if (api.defaults) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      }
      localStorage.setItem(TOKEN_KEY, token)
    } catch (err) {
      // 2. If backend is not running, unreachable, or returned 404/HTML, use fallback demo account
      const isNetworkOrTimeout =
        err.isBackendUnavailable ||
        !err.response ||
        err.code === 'ECONNABORTED' ||
        err.message?.includes('timeout') ||
        err.response?.status === 404 ||
        err.response?.status === 405 ||
        err.response?.status >= 500
      
      if (isNetworkOrTimeout) {
        const found = DEMO_FALLBACK.find(
          u => u.email.toLowerCase() === cleanEmail && u.password === password
        )
        if (found) {
          const { password: _, ...safeUser } = found
          const fallbackToken = `mock_jwt_${safeUser.id}_${Date.now()}`
          sessionUser = {
            ...safeUser,
            token: fallbackToken,
            lastLogin: new Date().toISOString(),
          }
          axios.defaults.headers.common['Authorization'] = `Bearer ${fallbackToken}`
          if (api.defaults) {
            api.defaults.headers.common['Authorization'] = `Bearer ${fallbackToken}`
          }
          localStorage.setItem(TOKEN_KEY, fallbackToken)
        } else {
          throw new Error('Backend server is unreachable and no matching demo account was found.')
        }
      } else {
        throw new Error(err.response?.data?.detail || 'Invalid email or password.')
      }
    }

    const session = {
      user: sessionUser,
      expiresAt: Date.now() + 8 * 60 * 60 * 1000, // 8 hours
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(sessionUser)

    logAudit(sessionUser.id, 'LOGIN', `User logged in as ${sessionUser.role}`)

    return sessionUser
  }

  const logout = () => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      try {
        api.post('/auth/logout', {}, {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 2000,
        }).catch(() => {})
      } catch (_) {}
    }
    if (user) {
      logAudit(user.id, 'LOGOUT', 'User logged out')
    }
    delete axios.defaults.headers.common['Authorization']
    if (api.defaults) {
      delete api.defaults.headers.common['Authorization']
    }
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  const hasPermission = (permission) => {
    if (!user) return false
    const perms = ROLE_PERMISSIONS[user.role] || []
    return perms.includes(permission) || perms.includes('*')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

// ── Role permissions matrix ───────────────────────────────────────────────────
export const ROLE_PERMISSIONS = {
  admin: ['*'],
  analyst: [
    'view_dashboard', 'view_livefeed', 'view_forensic',
    'run_detection', 'manage_cases', 'file_takedown',
    'view_registry', 'send_alert', 'generate_report',
  ],
  viewer: [
    'view_verify', 'submit_complaint', 'track_complaint',
    'view_public_feed',
  ],
}

export const ROLE_META = {
  admin: {
    label: 'Administrator',
    color: '#FF4545',
    bg: 'rgba(255,69,69,0.12)',
    border: 'rgba(255,69,69,0.3)',
    badge: '🛡️',
    home: '/dashboard',
  },
  analyst: {
    label: 'Analyst',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.3)',
    badge: '🔍',
    home: '/dashboard',
  },
  viewer: {
    label: 'Citizen',
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.12)',
    border: 'rgba(34,197,94,0.3)',
    badge: '👤',
    home: '/verify',
  },
}

// ── Simple audit log ──────────────────────────────────────────────────────────
export function logAudit(userId, action, detail) {
  try {
    const logs = JSON.parse(localStorage.getItem('satyacheck_audit') || '[]')
    logs.unshift({
      id: Date.now(),
      userId,
      action,
      detail,
      timestamp: new Date().toISOString(),
      ip: '—',
    })
    localStorage.setItem('satyacheck_audit', JSON.stringify(logs.slice(0, 500)))
  } catch (_) {}
}
