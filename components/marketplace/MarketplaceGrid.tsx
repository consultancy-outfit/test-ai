'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { ModelEntry } from '@/lib/models-db'

const PROVIDERS = ['OpenAI', 'Anthropic', 'Google DeepMind', 'Meta', 'Mistral', 'DeepSeek', 'Alibaba', 'xAI', 'NVIDIA NIM', 'Zhipu', 'Moonshot', 'Cohere', 'ElevenLabs', 'RunwayML', 'Stability AI']
const CATEGORIES = ['text', 'multimodal', 'code', 'image', 'audio', 'video']
const RATINGS = [{ label: 'Any', val: 0 }, { label: '4+', val: 4 }, { label: '4.5+', val: 4.5 }]
const LICENSES = ['Commercial', 'Open source', 'Research only']
const PRICING_TYPES = ['Pay-per-use', 'Subscription', 'Free tier', 'Enterprise']

const CATEGORY_ICONS: Record<string, string> = {
  text: '💬', multimodal: '🌐', code: '💻', image: '🖼️', audio: '🎵', video: '🎬',
}

export default function MarketplaceGrid() {
  const [models, setModels] = useState<ModelEntry[]>([])
  const [filtered, setFiltered] = useState<ModelEntry[]>([])
  const [query, setQuery] = useState('')
  const [selectedProviders, setSelectedProviders] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [minRating, setMinRating] = useState(0)
  const [freeOnly, setFreeOnly] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    // Read URL params on mount
    const params = new URLSearchParams(window.location.search)
    const lab = params.get('lab')
    const category = params.get('category')
    const budget = params.get('budget')
    const q = params.get('q')
    if (lab) setSelectedProviders([lab.replace('+', ' ')])
    if (category) setSelectedCategories([category])
    if (q) setQuery(q)
    if (budget === 'free') setFreeOnly(true)

    fetch('/api/models')
      .then(r => r.json())
      .then(d => { setModels(d.models); setLoading(false) })
  }, [])

  useEffect(() => {
    let results = models
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.tags.some(t => t.includes(q)) ||
        m.capabilities.some(c => c.toLowerCase().includes(q))
      )
    }
    if (selectedProviders.length > 0) {
      results = results.filter(m => selectedProviders.some(p => m.lab.toLowerCase().includes(p.toLowerCase())))
    }
    if (selectedCategories.length > 0) {
      results = results.filter(m => selectedCategories.includes(m.category))
    }
    if (minRating > 0) results = results.filter(m => m.rating >= minRating)
    if (freeOnly) results = results.filter(m => m.pricing.free)
    setFiltered(results)
  }, [models, query, selectedProviders, selectedCategories, minRating, freeOnly])

  const toggleProvider = (p: string) =>
    setSelectedProviders(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p])

  const toggleCategory = (c: string) =>
    setSelectedCategories(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])

  const clearFilters = () => {
    setQuery(''); setSelectedProviders([]); setSelectedCategories([]); setMinRating(0); setFreeOnly(false)
  }

  const hasFilters = query || selectedProviders.length > 0 || selectedCategories.length > 0 || minRating > 0 || freeOnly

  return (
    <div className="flex gap-8">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'block' : 'hidden'} lg:block w-64 shrink-0`}>
        <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-5 sticky top-24 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-[#F0EFFF]">Filters</h3>
            {hasFilters && (
              <button onClick={clearFilters} className="text-xs text-[#7C3AED] hover:underline">Clear all</button>
            )}
          </div>

          {/* Provider */}
          <div>
            <h4 className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">Provider</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {PROVIDERS.map(p => (
                <label key={p} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedProviders.includes(p)}
                    onChange={() => toggleProvider(p)}
                    className="accent-[#7C3AED] w-3.5 h-3.5"
                  />
                  <span className="text-sm text-[#9898B8] group-hover:text-[#F0EFFF] transition-colors">{p}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <h4 className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">Category</h4>
            <div className="space-y-2">
              {CATEGORIES.map(c => (
                <label key={c} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(c)}
                    onChange={() => toggleCategory(c)}
                    className="accent-[#7C3AED] w-3.5 h-3.5"
                  />
                  <span className="text-sm text-[#9898B8] group-hover:text-[#F0EFFF] transition-colors capitalize">
                    {CATEGORY_ICONS[c]} {c}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h4 className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">Pricing Model</h4>
            <div className="space-y-2">
              {PRICING_TYPES.map(pt => (
                <label key={pt} className="flex items-center gap-2.5 cursor-pointer group">
                  <input type="checkbox" className="accent-[#7C3AED] w-3.5 h-3.5" />
                  <span className="text-sm text-[#9898B8] group-hover:text-[#F0EFFF] transition-colors">{pt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Min Rating */}
          <div>
            <h4 className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">Min Rating</h4>
            <div className="space-y-2">
              {RATINGS.map(r => (
                <label key={r.label} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === r.val}
                    onChange={() => setMinRating(r.val)}
                    className="accent-[#7C3AED] w-3.5 h-3.5"
                  />
                  <span className="text-sm text-[#9898B8] group-hover:text-[#F0EFFF] transition-colors">
                    {r.label}{r.val > 0 ? ' ⭐' : ''}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* License */}
          <div>
            <h4 className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">License</h4>
            <div className="space-y-2">
              {LICENSES.map(l => (
                <label key={l} className="flex items-center gap-2.5 cursor-pointer group">
                  <input type="checkbox" className="accent-[#7C3AED] w-3.5 h-3.5" />
                  <span className="text-sm text-[#9898B8] group-hover:text-[#F0EFFF] transition-colors">{l}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Free only */}
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={freeOnly}
              onChange={e => setFreeOnly(e.target.checked)}
              className="accent-[#7C3AED] w-3.5 h-3.5"
            />
            <span className="text-sm text-[#F0EFFF] font-medium">Free tier only</span>
          </label>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Search + mobile filter toggle */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Search models, capabilities, providers..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-[#13131F] border border-[#1E1E35] rounded-full px-6 py-3 text-[#F0EFFF] placeholder-[#9898B8] focus:outline-none focus:border-[#7C3AED] transition-colors"
          />
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden px-4 py-3 bg-[#13131F] border border-[#1E1E35] rounded-full text-[#9898B8] hover:text-[#F0EFFF] transition-colors"
          >
            ⚙ Filters
          </button>
        </div>

        <p className="text-[#9898B8] text-sm mb-6">
          Showing <span className="text-[#F0EFFF] font-semibold">{filtered.length}</span> model{filtered.length !== 1 ? 's' : ''}
          {hasFilters && <button onClick={clearFilters} className="ml-2 text-[#7C3AED] hover:underline">Clear filters</button>}
        </p>

        {loading ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6 animate-pulse h-52" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map(model => <ModelCard key={model.id} model={model} />)}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-24 text-[#9898B8]">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg font-medium text-[#F0EFFF] mb-2">No models found</p>
            <p className="text-sm mb-4">Try adjusting your filters or search terms.</p>
            <button onClick={clearFilters} className="px-4 py-2 bg-[#7C3AED] text-white rounded-full text-sm">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  )
}

function ModelCard({ model }: { model: ModelEntry }) {
  const stars = Math.round(model.rating)
  return (
    <Link
      href={`/marketplace/${model.id}`}
      className="group bg-[#13131F] border border-[#1E1E35] rounded-2xl p-5 flex flex-col gap-4 hover:border-[#7C3AED]/50 hover:-translate-y-1 transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs text-[#9898B8]">{model.provider}</span>
            {model.badge && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/30 whitespace-nowrap">
                {model.badge}
              </span>
            )}
            <span className="text-xs px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 ml-auto">Live</span>
          </div>
          <h3 className="text-[#F0EFFF] font-semibold leading-tight group-hover:text-[#7C3AED] transition-colors">{model.name}</h3>
        </div>
        <span className="text-xl ml-3 shrink-0">{CATEGORY_ICONS[model.category] ?? '🤖'}</span>
      </div>

      <p className="text-[#9898B8] text-sm leading-relaxed flex-1 line-clamp-2">{model.description}</p>

      <div className="flex flex-wrap gap-1.5">
        {model.capabilities.slice(0, 3).map(cap => (
          <span key={cap} className="text-xs px-2 py-0.5 bg-[#0A0A12] border border-[#1E1E35] rounded-full text-[#9898B8]">
            {cap}
          </span>
        ))}
        {model.capabilities.length > 3 && (
          <span className="text-xs px-2 py-0.5 bg-[#0A0A12] border border-[#1E1E35] rounded-full text-[#9898B8]">
            +{model.capabilities.length - 3}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#1E1E35]">
        <div className="flex items-center gap-1.5">
          <span className="text-yellow-400 text-sm">{'★'.repeat(stars)}</span>
          <span className="text-[#9898B8] text-xs">({model.reviews.toLocaleString()})</span>
        </div>
        <div>
          {model.pricing.free ? (
            <span className="text-green-400 text-sm font-medium">Free</span>
          ) : (
            <span className="text-[#9898B8] text-xs">{model.pricing.input ?? model.pricing.note}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
