import Header from '@/components/Header'
import HeroSection from '@/components/landing/HeroSection'
import StatsStrip from '@/components/landing/StatsStrip'
import FeatureGrid from '@/components/landing/FeatureGrid'
import BrowseByLab from '@/components/landing/BrowseByLab'
import ComparisonTable from '@/components/landing/ComparisonTable'
import TrendingSection from '@/components/landing/TrendingSection'
import BudgetSection from '@/components/landing/BudgetSection'
import UseCaseSection from '@/components/landing/UseCaseSection'
import NewsletterSection from '@/components/landing/NewsletterSection'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { getFeaturedModels } from '@/lib/models-db'

export default function LandingPage() {
  const featured = getFeaturedModels().slice(0, 8)

  return (
    <div className="min-h-screen bg-[#0A0A12]">
      <Header />

      <main>
        <HeroSection />
         <StatsStrip />
        {/* Featured Models */}
        <section id="models" className="py-20 px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0F0F1A]/50 to-transparent pointer-events-none" />
          <div className="relative max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-bold text-violet-400 uppercase tracking-[0.2em] mb-2">Powered by the best</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">Featured Models</h2>
              </div>
              <Link href="/marketplace" className="text-sm text-[#9898B8] hover:text-[#7C3AED] transition-colors hidden sm:block">
                Browse all 36 →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((model) => (
                <Link
                  key={model.id}
                  href={`/marketplace/${model.id}`}
                  className="group bg-[#13131F] border border-[#1E1E35] rounded-2xl p-5 hover:border-[#7C3AED]/50 hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-xs text-[#9898B8] mb-1">{model.provider}</div>
                      <div className="font-semibold text-[#F0EFFF] group-hover:text-[#7C3AED] transition-colors">{model.name}</div>
                    </div>
                    {model.badge && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/30 whitespace-nowrap ml-2">
                        {model.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#9898B8] line-clamp-2 leading-relaxed mb-3">{model.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex text-yellow-400 text-xs">{'★'.repeat(Math.round(model.rating))}</div>
                    <span className="text-xs text-[#9898B8]">
                      {model.pricing.free ? <span className="text-green-400">Free</span> : model.pricing.input}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
       
        <BrowseByLab />
        <ComparisonTable />
        <TrendingSection />
        <BudgetSection />
        <UseCaseSection />

        {/* How it Works */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs font-bold text-cyan-400 uppercase tracking-[0.2em] mb-3">Simple as 1-2-3</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">How NexusAI Works</h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { step: '01', title: 'Discover', description: 'Browse 36+ models from 15 top AI labs. Filter by capability, budget, or use case.', icon: '🧭', color: 'from-violet-500/20 to-violet-600/5' },
                { step: '02', title: 'Compare', description: 'Side-by-side benchmarks, pricing, and reviews to find your perfect model.', icon: '⚖️', color: 'from-indigo-500/20 to-indigo-600/5' },
                { step: '03', title: 'Deploy', description: 'Chat directly, build an agent, or copy API code to integrate in minutes.', icon: '🚀', color: 'from-cyan-500/20 to-cyan-600/5' },
              ].map(({ step, title, description, icon, color }) => (
                <div key={step} className={`relative bg-[#13131F] border border-[#1E1E35] rounded-2xl p-8 overflow-hidden group hover:border-violet-500/30 hover:-translate-y-1 transition-all`}>
                  <div className={`absolute inset-0 bg-linear-to-br ${color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                  <div className="relative">
                    <div className="text-4xl mb-4">{icon}</div>
                    <div className="text-6xl font-extrabold text-[#1E1E35] absolute top-4 right-5 select-none">{step}</div>
                    <h3 className="font-bold text-xl text-[#F0EFFF] mb-2">{title}</h3>
                    <p className="text-[#9898B8] text-sm leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSection />

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-[#7C3AED] via-[#4F46E5] to-[#06B6D4]" />
              <div className="relative text-center p-12 sm:p-16">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                  Start Building with AI Today
                </h2>
                <p className="text-white/75 mb-10 text-lg">
                  Join 82K builders who use NexusAI to discover and deploy the world&apos;s best AI models.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/auth/signup" className="bg-white text-[#4F46E5] font-bold px-8 py-3.5 rounded-xl hover:bg-white/90 transition-colors shadow-xl">
                    Get Started Free →
                  </Link>
                  <Link href="/marketplace" className="border border-white/30 bg-white/10 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/20 transition-colors backdrop-blur-sm">
                    Browse Models
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
