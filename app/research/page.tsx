import type { Metadata } from 'next'
import { Suspense } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ResearchFeed from '@/components/research/ResearchFeed'

export const metadata: Metadata = {
  title: 'AI Research Feed — TestAi',
  description: 'Stay up to date with the latest AI research, model releases, benchmarks, and safety developments.',
}

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-[#0A0A12]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#F0EFFF] mb-4">
            AI{' '}
            <span className="bg-linear-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
              Research
            </span>
          </h1>
          <p className="text-[#9898B8] text-lg max-w-2xl">
            The latest breakthroughs, model releases, and research from every major AI lab — curated and summarized.
          </p>
        </div>
        <Suspense fallback={<div className="text-[#9898B8]">Loading articles...</div>}>
          <ResearchFeed />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
