'use client'

import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-[#13131F] border border-[#1E1E35] rounded-3xl p-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-[#7C3AED]/5 via-transparent to-[#06B6D4]/5 pointer-events-none" />
          <div className="relative">
            <div className="text-4xl mb-4">📬</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F0EFFF] mb-2">Stay ahead of the curve</h2>
            <p className="text-[#9898B8] mb-8">New models drop every week. Don&apos;t miss a release.</p>

            {submitted ? (
              <div className="py-4">
                <div className="text-3xl mb-2">🎉</div>
                <p className="text-[#F0EFFF] font-semibold">You&apos;re subscribed!</p>
                <p className="text-[#9898B8] text-sm mt-1">We&apos;ll notify you when new models drop.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-[#0A0A12] border border-[#1E1E35] rounded-full px-5 py-3 text-[#F0EFFF] placeholder-[#9898B8] focus:outline-none focus:border-[#7C3AED] transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white font-semibold rounded-full transition-all whitespace-nowrap"
                >
                  Subscribe free →
                </button>
              </form>
            )}

            <p className="text-xs text-[#5A5A80] mt-4">No spam. Unsubscribe any time. Trusted by 82K+ builders.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
