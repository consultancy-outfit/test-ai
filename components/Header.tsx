'use client'

import { useState } from 'react'
import Link from 'next/link'
import UserMenu from '@/components/auth/UserMenu'

const languages = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ur', label: 'اردو' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'ru', label: 'Русский' },
  { code: 'it', label: 'Italiano' },
  { code: 'nl', label: 'Nederlands' },
]

const navLinks = [
  { label: 'Chat Hub', href: '/chat' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Discover New', href: '/research' },
  { label: 'Agents', href: '/agents' },
]

export default function Header() {
  const [langOpen, setLangOpen] = useState(false)
  const [selectedLang, setSelectedLang] = useState('en')
  const [menuOpen, setMenuOpen] = useState(false)

  const currentLang = languages.find(l => l.code === selectedLang)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#1E1E35] bg-[#0A0A12]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-violet-500/25">
              N
            </div>
            <span className="font-bold text-lg text-[#F0EFFF]">TestAi</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="px-4 py-2 text-sm font-medium text-[#9898B8] hover:text-[#F0EFFF] rounded-lg hover:bg-white/5 transition-all"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">

            {/* Language Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-sm text-[#9898B8] hover:text-[#F0EFFF] px-3 py-2 rounded-lg hover:bg-white/5 transition-all"
              >
                <span className="text-base">🌐</span>
                <span className="uppercase font-medium">{currentLang?.code.toUpperCase()}</span>
                <svg className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-[#13131F] border border-[#1E1E35] rounded-xl shadow-2xl shadow-black/50 overflow-hidden z-50 max-h-80 overflow-y-auto">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => { setSelectedLang(lang.code); setLangOpen(false) }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-white/5 transition-colors flex items-center justify-between ${selectedLang === lang.code ? 'text-[#7C3AED] font-semibold' : 'text-[#9898B8]'}`}
                    >
                      <span>{lang.label}</span>
                      {selectedLang === lang.code && <span className="text-[#7C3AED]">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <UserMenu />

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5 text-[#9898B8] transition-colors"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#1E1E35] py-3 space-y-1">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="block px-3 py-2.5 text-sm font-medium text-[#9898B8] hover:text-[#F0EFFF] rounded-lg hover:bg-white/5 transition-all"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[#1E1E35] mt-2 space-y-1">
              <Link href="/auth/signin" className="block px-3 py-2.5 text-sm font-medium text-[#9898B8] hover:text-[#F0EFFF] rounded-lg hover:bg-white/5" onClick={() => setMenuOpen(false)}>
                Sign in
              </Link>
              <Link href="/auth/signup" className="block px-3 py-2.5 text-sm font-semibold text-[#7C3AED] hover:text-violet-400 rounded-lg hover:bg-white/5" onClick={() => setMenuOpen(false)}>
                Get Started →
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
