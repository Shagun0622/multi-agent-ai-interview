import React, { createContext, useContext, useState } from 'react'
import { FiSidebar } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import api from '../utils/axios'

const WorkspaceNavigationContext = createContext(null)

export function useWorkspaceNavigation() {
    return useContext(WorkspaceNavigationContext)
}

export function WorkspaceNavToggle({ className = '' }) {
    const navigation = useWorkspaceNavigation()
    return (
        <button
            type="button"
            onClick={navigation?.openMobileNav}
            aria-label="Open workspace navigation"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:hidden ${className}`}
        >
            <FiSidebar size={18} />
        </button>
    )
}

function WorkspaceShell({ user, setUser, children }) {
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [mobileOpen, setMobileOpen] = useState(false)
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            const response = await api.get('/api/auth/logout')
            if (response.data.success) {
                setUser(null)
                navigate('/')
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <WorkspaceNavigationContext.Provider value={{ openMobileNav: () => setMobileOpen(true) }}>
            <div className="min-h-screen bg-[#f7f7f7]" style={{ '--sidebar-width': sidebarOpen ? '260px' : '72px' }}>
                <Sidebar
                    user={user}
                    onNewInterview={() => navigate('/interview')}
                    onLogout={handleLogout}
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    moblieOpen={mobileOpen}
                    setMoblieOpen={setMobileOpen}
                />
                <main className={`min-h-screen min-w-0 transition-[margin] duration-300 ${sidebarOpen ? 'md:ml-[260px]' : 'md:ml-[72px]'}`}>
                    {children}
                </main>
            </div>
        </WorkspaceNavigationContext.Provider>
    )
}

export default WorkspaceShell
