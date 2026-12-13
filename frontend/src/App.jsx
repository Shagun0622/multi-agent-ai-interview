
import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Scorer from './pages/Scorer'
import ResumeBuilder from './pages/ResumeBuilder'
import InterviewStart from './pages/InterviewStart'
import InterviewPage from './pages/InterviewPage'
import InterviewReport from './pages/InterviewReport'
import Roadmap from './pages/Roadmap'
import Billing from './pages/Billing'
import WorkspaceShell from './components/WorkspaceShell'

import { getCurrentUser } from './apis/user.api'
import { getResume } from './apis/resume.api'
import { setResume } from './redux/resumeSlice'
import { GiArtificialHive } from 'react-icons/gi'
import { FiAlertCircle, FiArrowRight, FiLoader } from 'react-icons/fi'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [startupError, setStartupError] = useState(false)

  const dispatch = useDispatch()

  useEffect(() => {
    let cancelled = false

    const wait = (ms) =>
      new Promise(resolve => setTimeout(resolve, ms))

    

const warmupServices = async () => {
  const maxAttempts = 12

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 180000)

      let response

      try {
        response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/warmup`,
          {
            credentials: 'include',
            signal: controller.signal
          }
        )
      } finally {
        clearTimeout(timeout)
      }

      const result = await response.json()

      console.log(`Warmup attempt ${attempt}:`, result.services)

      if (result.ready && response.ok) {
        return true
      }
    } catch (error) {
      console.log(`Warmup attempt ${attempt}:`, error.message)
    }

    if (attempt < maxAttempts) {
      await wait(10000)
    }
  }

  return false
}



    const initializeApp = async () => {
      try {
        const ready = await warmupServices()

        if (!ready) {
          if (!cancelled) setStartupError(true)
          return
        }

        const data = await getCurrentUser()

        if (cancelled) return

        const currentUser = data?.user || null
        setUser(currentUser)

        if (currentUser) {
          try {
            const result = await getResume()
            if (!cancelled) {
              dispatch(setResume(result?.data))
            }
          } catch (error) {
            console.error('Resume loading failed:', error)
          }
        }
      } catch (error) {
        console.error('App initialization failed:', error)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    initializeApp()

    return () => {
      cancelled = true
    }
  }, [dispatch])

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#f7f7f7] px-5 py-8">
        <div className="fixed inset-x-0 top-0 h-1 overflow-hidden bg-slate-200">
          <div className="h-full w-1/3 animate-[loading-slide_1.6s_ease-in-out_infinite] bg-black" />
        </div>
        <section aria-live="polite" className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,.08)] sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white"><GiArtificialHive size={22} /></span>
            <div>
              <p className="text-sm font-semibold text-slate-950">FresherAI</p>
              <p className="text-xs text-slate-500">Your interview workspace</p>
            </div>
            <FiLoader className="ml-auto animate-spin text-slate-500" size={18} aria-hidden="true" />
          </div>

          <div className="mt-8">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-950">Preparing your workspace</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">Connecting to FresherAI. The first start can take a little longer while services come online.</p>
          </div>

          <div aria-hidden="true" className="mt-7 space-y-3">
            <div className="h-2.5 w-2/5 animate-pulse rounded-full bg-slate-200" />
            <div className="grid grid-cols-3 gap-3">
              <div className="h-16 animate-pulse rounded-lg border border-slate-100 bg-slate-50" />
              <div className="h-16 animate-pulse rounded-lg border border-slate-100 bg-slate-50" />
              <div className="h-16 animate-pulse rounded-lg border border-slate-100 bg-slate-50" />
            </div>
            <div className="h-24 animate-pulse rounded-lg border border-slate-100 bg-slate-50" />
          </div>
          <p className="mt-5 text-xs text-slate-500">This page will continue automatically when your workspace is ready.</p>
        </section>
      </div>
    )
  }

  if (startupError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f7f7] px-5 py-8">
        <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-9">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700"><FiAlertCircle size={22} /></span>
          <h1 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">We couldn’t connect just yet</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">FresherAI services are taking longer than expected to start. Try again in a moment.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Try again <FiArrowRight size={15} />
          </button>
        </section>
      </div>
    )
  }

  const workspace = (page) => (
    <WorkspaceShell user={user} setUser={setUser}>
      {page}
    </WorkspaceShell>
  )

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? <Navigate to="/dashboard" replace /> : <Home setUser={setUser} />
        }
      />

      <Route
        path="/dashboard"
        element={
          user ? workspace(<Dashboard user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/scorer"
        element={
          user ? workspace(<Scorer user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/resume"
        element={
          user ? workspace(<ResumeBuilder user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/interview"
        element={
          user ? workspace(<InterviewStart user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/interview/:id"
        element={
          user ? workspace(<InterviewPage user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/interview/:id/report"
        element={
          user ? workspace(<InterviewReport user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/roadmap"
        element={
          user ? workspace(<Roadmap user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />

      <Route
        path="/billing"
        element={
          user ? workspace(<Billing user={user} setUser={setUser} />) : <Navigate to="/" replace />
        }
      />
    </Routes>
  )
}

export default App
