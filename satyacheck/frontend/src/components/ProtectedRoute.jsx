import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth, ROLE_META } from '../context/AuthContext'

/**
 * Usage:
 *  <ProtectedRoute>                        — just requires login
 *  <ProtectedRoute roles={['admin']}>      — requires specific role(s)
 *  <ProtectedRoute permission="manage_cases"> — requires specific permission
 */
export default function ProtectedRoute({ children, roles, permission }) {
  const { user, loading, hasPermission } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: '#f0f2f5',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 40, height: 40, border: '3px solid #e5e7eb', borderTopColor: '#1a3a6b',
            borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px',
          }} />
          <div style={{ fontSize: 13, color: '#6b7280', fontFamily: 'sans-serif' }}>Loading…</div>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (roles && !roles.includes(user.role)) {
    return <AccessDenied user={user} required={roles} />
  }

  if (permission && !hasPermission(permission)) {
    return <AccessDenied user={user} permission={permission} />
  }

  return children
}

function AccessDenied({ user, required, permission }) {
  const meta = ROLE_META[user.role]
  return (
    <div style={{
      minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      <div style={{ textAlign: 'center', maxWidth: 400 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🚫</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111827', marginBottom: 8 }}>Access Denied</h2>
        <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 20, lineHeight: 1.6 }}>
          Your current role <strong style={{ color: meta.color }}>({meta.label})</strong> does not have
          permission to access this section.
          {required && ` Required: ${required.join(', ')}`}
          {permission && ` Required permission: ${permission}`}
        </p>
        <a href={meta.home} style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: '#1a3a6b', color: '#fff', padding: '10px 20px',
          borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none',
        }}>
          Go to your dashboard
        </a>
      </div>
    </div>
  )
}