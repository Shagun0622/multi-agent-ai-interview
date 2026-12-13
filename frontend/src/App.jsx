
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
      <div className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-[#f5f5f5] px-4 py-8 sm:px-6">
        <div role="progressbar" aria-label="Connecting to your workspace" className="fixed inset-x-0 top-0 h-1 overflow-hidden bg-neutral-200">
          <div className="h-full w-1/3 animate-[loading-slide_1.6s_ease-in-out_infinite] bg-neutral-900" />
        </div>
        <section aria-live="polite" aria-busy="true" className="w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 shadow-[0_18px_55px_rgba(0,0,0,.07)] sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-white"><GiArtificialHive size={22} /></span>
            <div>
              <p className="text-sm font-semibold text-slate-950">FresherAI</p>
              <p className="text-xs text-slate-500">Career preparation workspace</p>
            </div>
            <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[.1em] text-neutral-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neutral-900" /> Connecting
            </span>
          </div>

          <div className="mt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[.15em] text-neutral-500">Workspace startup</p>
            <h1 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">Getting your workspace ready</h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">We’re waiting for the interview service to come online. Your workspace will open here automatically.</p>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-3">
            <FiLoader className="shrink-0 animate-spin text-neutral-700" size={16} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-800">Connecting to FresherAI</p>
              <p className="mt-0.5 text-[11px] text-slate-500">The first start can take a little longer.</p>
            </div>
            <span className="hidden text-[10px] font-medium text-slate-400 sm:block">AUTO-RETRYING</span>
          </div>

          <div aria-hidden="true" className="mt-5 rounded-xl border border-neutral-200 p-3.5 sm:p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="loading-shimmer h-3 w-28 rounded-full" />
              <div className="loading-shimmer h-5 w-16 rounded-md" />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="rounded-lg border border-neutral-100 bg-neutral-50 p-2.5 sm:p-3">
                  <div className="loading-shimmer h-2 w-3/5 rounded-full" />
                  <div className="loading-shimmer mt-2.5 h-4 w-2/5 rounded-sm" />
                </div>
              ))}
            </div>
            <div className="relative mt-3 h-20 overflow-hidden rounded-lg border border-neutral-100 bg-[#fafafa] sm:h-24">
              <div className="absolute inset-x-2 top-1/4 border-t border-neutral-100" />
              <div className="absolute inset-x-2 top-2/4 border-t border-neutral-100" />
              <div className="absolute inset-x-2 top-3/4 border-t border-neutral-100" />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                <path d="M0 76 C42 70 52 60 92 65 S153 79 198 52 S258 57 300 43 S359 54 395 31 S455 38 500 17" fill="none" stroke="#c4c4c4" strokeWidth="2" strokeDasharray="5 5" />
              </svg>
              <div className="loading-shimmer absolute bottom-2 left-2 h-2 w-12 rounded-full" />
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-slate-500">No need to refresh. We’ll continue as soon as it’s ready.</p>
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
