'use client'

import { useState, useEffect } from 'react'
import type { ResearchArticle } from '@/lib/research-db'

const CATEGORIES = ['All', 'model-release', 'research', 'benchmark', 'safety', 'product', 'open-source']

const CATEGORY_LABELS: Record<string, string> = {
  'model-release': 'Model Release',
  'research': 'Research',
  'benchmark': 'Benchmark',
  'safety': 'Safety',
  'product': 'Product',
  'open-source': 'Open Source',
}

const CATEGORY_COLORS: Record<string, string> = {
  'model-release': 'bg-[#7C3AED]/20 text-[#7C3AED] border-[#7C3AED]/30',
  'research': 'bg-[#06B6D4]/20 text-[#06B6D4] border-[#06B6D4]/30',
  'benchmark': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'safety': 'bg-red-500/20 text-red-400 border-red-500/30',
  'product': 'bg-green-500/20 text-green-400 border-green-500/30',
  'open-source': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
}

export default function ResearchFeed() {
  const [articles, setArticles] = useState<ResearchArticle[]>([])
  const [filtered, setFiltered] = useState<ResearchArticle[]>([])
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'all' | 'trending' | 'featured'>('all')

  useEffect(() => {
    const params = tab !== 'all' ? `?${tab}=true` : ''
    fetch(`/api/research${params}`)
      .then(r => r.json())
      .then(d => { setArticles(d.articles); setLoading(false) })
  }, [tab])

  useEffect(() => {
    let results = articles
    if (category !== 'All') results = results.filter(a => a.category === category)
    if (query) {
      const q = query.toLowerCase()
      results = results.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some(t => t.includes(q))
      )
    }
    setFiltered(results)
  }, [category, query, articles])

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar */}
      <aside className="lg:w-64 flex-shrink-0">
        <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-4 sticky top-24">
          <h3 className="text-[#F0EFFF] font-semibold mb-4">Categories</h3>
          <div className="flex flex-col gap-1">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`text-left px-3 py-2 rounded-xl text-sm transition-all ${
                  category === c
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#9898B8] hover:bg-[#0A0A12] hover:text-[#F0EFFF]'
                }`}
              >
                {c === 'All' ? 'All Articles' : CATEGORY_LABELS[c]}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main feed */}
      <div className="flex-1 min-w-0">
        {/* Tabs + search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex bg-[#13131F] border border-[#1E1E35] rounded-full p-1 self-start">
            {(['all', 'trending', 'featured'] as const).map(t => (
              <button
                key={t}
                onClick={() => { setTab(t); setLoading(true) }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
                  tab === t ? 'bg-[#7C3AED] text-white' : 'text-[#9898B8] hover:text-[#F0EFFF]'
                }`}
              >
                {t === 'all' ? 'All' : t === 'trending' ? '🔥 Trending' : '⭐ Featured'}
              </button>
            ))}
          </div>
          <input
            type="text"
            placeholder="Search articles..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 bg-[#13131F] border border-[#1E1E35] rounded-full px-5 py-2 text-[#F0EFFF] placeholder-[#9898B8] focus:outline-none focus:border-[#7C3AED] text-sm transition-colors"
          />
        </div>

        {loading ? (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6 animate-pulse h-36" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-24 text-[#9898B8]">
            <div className="text-5xl mb-4">📭</div>
            <p className="text-lg">No articles found.</p>
          </div>
        )}
      </div>
    </div>
  )
}

function ArticleCard({ article }: { article: ResearchArticle }) {
  return (
    <article className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6 hover:border-[#7C3AED] transition-all group cursor-pointer">
      <div className="flex items-start gap-4">
        <div className="text-3xl flex-shrink-0">{article.labIcon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-0.5 rounded-full border ${CATEGORY_COLORS[article.category] ?? 'bg-[#1E1E35] text-[#9898B8] border-[#2A2A45]'}`}>
              {CATEGORY_LABELS[article.category] ?? article.category}
            </span>
            {article.trending && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                🔥 Trending
              </span>
            )}
            <span className="text-[#9898B8] text-xs ml-auto">{article.lab} · {article.date} · {article.readTime} read</span>
          </div>
          <h2 className="text-[#F0EFFF] font-semibold text-lg leading-snug mb-2 group-hover:text-[#7C3AED] transition-colors">
            {article.title}
          </h2>
          <p className="text-[#9898B8] text-sm leading-relaxed line-clamp-2">{article.summary}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {article.tags.map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 bg-[#0A0A12] border border-[#1E1E35] rounded-full text-[#9898B8]">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
