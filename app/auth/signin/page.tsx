import type { Metadata } from 'next'
import Link from 'next/link'
import SignInForm from '@/components/auth/SignInForm'

export const metadata: Metadata = {
  title: 'Sign In — TestAi',
  description: 'Sign in to your TestAi account',
}

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#0A0A12] flex flex-col">
      {/* Minimal top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E1E35]">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-sm font-bold">
            N
          </div>
          <span className="font-bold text-[#F0EFFF]">TestAi</span>
        </Link>
        <Link href="/auth/signup" className="text-sm text-[#9898B8] hover:text-[#F0EFFF] transition-colors">
          No account?{' '}
          <span className="text-[#7C3AED] font-medium">Sign up free →</span>
        </Link>
      </div>

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#06B6D4]/10 rounded-full blur-3xl" />
      </div>

      {/* Form centered */}
      <div className="flex-1 flex items-center justify-center px-4 py-16 relative">
        <SignInForm />
      </div>
    </div>
  )
}
