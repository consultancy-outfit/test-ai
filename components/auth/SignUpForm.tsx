'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignUpForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)

  const strength = password.length === 0 ? 0 : password.length < 8 ? 1 : password.length < 12 ? 2 : 3
  const strengthLabel = ['', 'Weak', 'Good', 'Strong']
  const strengthColor = ['', 'bg-red-500', 'bg-yellow-500', 'bg-green-500']

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json() as { error?: string }
      if (!res.ok) {
        setError(data.error ?? 'Sign up failed')
      } else {
        router.push('/chat')
        router.refresh()
      }
    } catch {
      setError('Network error — please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-8 shadow-2xl shadow-black/40">

        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white font-bold shadow-lg shadow-violet-500/30">
            N
          </div>
          <span className="font-bold text-xl text-[#F0EFFF]">TestAi</span>
        </div>

        <h1 className="text-2xl font-bold text-[#F0EFFF] mb-1">Create your account</h1>
        <p className="text-sm text-[#9898B8] mb-7">Start building with AI — free forever</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[#9898B8] mb-1.5">Full name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Jane Smith"
              required
              className="w-full bg-[#0A0A12] border border-[#1E1E35] rounded-xl px-4 py-3 text-sm text-[#F0EFFF] placeholder-[#4A4A6A] focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#9898B8] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-[#0A0A12] border border-[#1E1E35] rounded-xl px-4 py-3 text-sm text-[#F0EFFF] placeholder-[#4A4A6A] focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-[#9898B8] mb-1.5">Password</label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
                required
                className="w-full bg-[#0A0A12] border border-[#1E1E35] rounded-xl px-4 py-3 pr-11 text-sm text-[#F0EFFF] placeholder-[#4A4A6A] focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED]/50 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A4A6A] hover:text-[#9898B8] transition-colors text-lg"
              >
                {showPw ? '🙈' : '👁️'}
              </button>
            </div>
            {/* Strength bar */}
            {password.length > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex gap-1 flex-1">
                  {[1, 2, 3].map(i => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all ${i <= strength ? strengthColor[strength] : 'bg-[#1E1E35]'}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#9898B8]">{strengthLabel[strength]}</span>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-[#9898B8] mb-1.5">Confirm password</label>
            <input
              type={showPw ? 'text' : 'password'}
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              placeholder="Repeat your password"
              required
              className={`w-full bg-[#0A0A12] border rounded-xl px-4 py-3 text-sm text-[#F0EFFF] placeholder-[#4A4A6A] focus:outline-none focus:ring-1 transition-all ${
                confirm && confirm !== password
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-[#1E1E35] focus:border-[#7C3AED] focus:ring-[#7C3AED]/50'
              }`}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-sm text-red-400">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Terms notice */}
          <p className="text-xs text-[#4A4A6A] leading-relaxed">
            By creating an account, you agree to our{' '}
            <span className="text-[#7C3AED]">Terms of Service</span> and{' '}
            <span className="text-[#7C3AED]">Privacy Policy</span>.
          </p>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-linear-to-r from-[#7C3AED] to-[#4F46E5] text-white font-semibold text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-violet-500/20 transition-all"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating account…
              </span>
            ) : 'Create account →'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-[#1E1E35]" />
          <span className="text-xs text-[#4A4A6A]">OR</span>
          <div className="flex-1 h-px bg-[#1E1E35]" />
        </div>

        <p className="text-center text-sm text-[#9898B8]">
          Already have an account?{' '}
          <Link href="/auth/signin" className="text-[#7C3AED] hover:text-violet-400 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
