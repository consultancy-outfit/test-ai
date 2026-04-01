import type { Metadata } from 'next'
import { Suspense } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AgentBuilder from '@/components/agents/AgentBuilder'

export const metadata: Metadata = {
  title: 'AI Agent Builder — TestAi',
  description: 'Build and deploy custom AI agents for research, coding, writing, customer support, and more.',
}

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A12]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#F0EFFF] mb-4">
            AI Agent{' '}
            <span className="bg-linear-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
              Builder
            </span>
          </h1>
          <p className="text-[#9898B8] text-lg max-w-2xl">
            Deploy autonomous AI agents that handle complex, multi-step tasks. Choose a template and go live in minutes.
          </p>
        </div>
        <Suspense fallback={<div className="text-[#9898B8]">Loading agents...</div>}>
          <AgentBuilder />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
