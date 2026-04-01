'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface PublicUser {
  id: string
  name: string
  email: string
}

export default function UserMenu() {
  const router = useRouter()
  const [user, setUser] = useState<PublicUser | null>(null)
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then((data: { user: PublicUser | null }) => {
        setUser(data.user)
        setLoaded(true)
      })
      .catch(() => setLoaded(true))
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  async function signOut() {
    await fetch('/api/auth/signout', { method: 'POST' })
    setUser(null)
    setOpen(false)
    router.push('/')
    router.refresh()
  }

  // Still loading
  if (!loaded) {
    return <div className="w-24 h-8 bg-[#1E1E35] rounded-lg animate-pulse" />
  }

  // Logged in
  if (user) {
    const initials = user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    return (
      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen(v => !v)}
          className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-all"
        >
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#7C3AED] to-[#4F46E5] flex items-center justify-center text-white text-xs font-bold shadow-md">
            {initials}
          </div>
          <span className="hidden sm:block text-sm font-medium text-[#F0EFFF] max-w-24 truncate">{user.name.split(' ')[0]}</span>
          <svg className={`w-3 h-3 text-[#9898B8] transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-2 w-56 bg-[#13131F] border border-[#1E1E35] rounded-xl shadow-2xl shadow-black/60 overflow-hidden z-50">
            {/* User info */}
            <div className="px-4 py-3 border-b border-[#1E1E35]">
              <p className="text-sm font-semibold text-[#F0EFFF] truncate">{user.name}</p>
              <p className="text-xs text-[#9898B8] truncate">{user.email}</p>
            </div>
            {/* Menu items */}
            <div className="py-1">
              <Link
                href="/chat"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#9898B8] hover:text-[#F0EFFF] hover:bg-white/5 transition-all"
              >
                <span>💬</span> Chat Hub
              </Link>
              <Link
                href="/agents"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#9898B8] hover:text-[#F0EFFF] hover:bg-white/5 transition-all"
              >
                <span>🤖</span> My Agents
              </Link>
            </div>
            <div className="py-1 border-t border-[#1E1E35]">
              <button
                onClick={signOut}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all"
              >
                <span>↩️</span> Sign out
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Logged out
  return (
    <div className="flex items-center gap-2">
      <Link
        href="/auth/signin"
        className="hidden sm:block text-sm font-medium text-[#9898B8] hover:text-[#F0EFFF] px-4 py-2 rounded-lg border border-[#1E1E35] hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/5 transition-all"
      >
        Sign in
      </Link>
      <Link
        href="/auth/signup"
        className="text-sm font-semibold text-white px-4 py-2 rounded-lg bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 shadow-lg shadow-violet-500/20 transition-all"
      >
        Get Started →
      </Link>
    </div>
  )
}
