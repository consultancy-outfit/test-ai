import type { Metadata } from 'next'
import { Suspense } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MarketplaceGrid from '@/components/marketplace/MarketplaceGrid'

export const metadata: Metadata = {
  title: 'AI Model Marketplace — TestAi',
  description: 'Discover and compare 36+ AI models from Anthropic, OpenAI, Google, Meta, and more.',
}

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-[#0A0A12] flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-10">
          <p className="text-xs font-bold text-violet-400 uppercase tracking-[0.2em] mb-2">36 models · 15 labs</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#F0EFFF] mb-3">
            AI Model{' '}
            <span className="bg-linear-to-r from-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent">
              Marketplace
            </span>
          </h1>
          <p className="text-[#9898B8] text-lg max-w-2xl">
            Explore frontier AI models across text, code, image, audio, and video. Compare capabilities, pricing, and benchmarks.
          </p>
        </div>
        <Suspense fallback={
          <div className="flex items-center gap-3 text-[#9898B8] py-12">
            <div className="w-5 h-5 rounded-full border-2 border-[#7C3AED] border-t-transparent animate-spin" />
            Loading models...
          </div>
        }>
          <MarketplaceGrid />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
