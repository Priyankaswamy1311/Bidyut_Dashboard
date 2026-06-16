import { Routes, Route, Navigate } from 'react-router'
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import type { Session } from '@supabase/supabase-js'
import SignInPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import RobotHome from './pages/RobotHome'
import G1Monitoring from './pages/G1Monitoring'
import GO2Monitoring from './pages/GO2Monitoring'

// Auth guard – redirects to /signin if not logged in
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null | undefined>(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(sess)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  if (session === undefined) {
    // Still loading – show nothing (or a spinner)
    return null
  }

  return session ? <>{children}</> : <Navigate to="/" replace />
}

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />

      {/* Protected routes – require sign‑in */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <RobotHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/g1"
        element={
          <ProtectedRoute>
            <G1Monitoring />
          </ProtectedRoute>
        }
      />
      <Route
        path="/go2"
        element={
          <ProtectedRoute>
            <GO2Monitoring />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
