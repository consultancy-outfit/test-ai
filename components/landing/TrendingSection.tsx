import Link from 'next/link'

const trending = [
  { id: 'claude-opus-4-6', icon: '🟠', lab: 'Anthropic', name: 'Claude Opus 4.6', tag: 'Latest flagship model with enhanced capabilities', badge: '🆕 New' },
  { id: 'gemini-3-1-pro', icon: '🔵', lab: 'Google DeepMind', name: 'Gemini 3.1 Pro', tag: 'Advanced multimodal AI — top video & math scores', badge: '🔥 Hot' },
  { id: 'gpt-5-4', icon: '⚡', lab: 'OpenAI', name: 'GPT-5.4', tag: 'Latest GPT generation with agentic capabilities', badge: '🆕 New' },
  { id: 'grok-4-1-fast', icon: '✖️', lab: 'xAI', name: 'Grok-4-1 Fast', tag: 'Real-time X data + ultra-low latency inference', badge: '⚡ Fast' },
  { id: 'llama-4-maverick', icon: '🦙', lab: 'Meta', name: 'Llama 4 Maverick', tag: 'Open-weights multimodal rival to closed models', badge: '🔓 Open' },
]

export default function TrendingSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">🔥 Trending This Week</h2>
            <p className="text-[#9898B8] mt-2">The models everyone is talking about right now.</p>
          </div>
          <Link href="/research" className="text-sm text-[#9898B8] hover:text-[#7C3AED] transition-colors hidden sm:block">
            View research feed →
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 overflow-x-auto pb-2">
          {trending.map((item, i) => (
            <Link
              key={item.id}
              href={`/marketplace/${item.id}`}
              className="group flex-1 min-w-[220px] bg-[#13131F] border border-[#1E1E35] rounded-2xl p-5 hover:border-[#7C3AED]/50 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#1E1E35] text-[#9898B8]">{item.badge}</span>
              </div>
              <div className="text-xs text-[#9898B8] mb-1">{item.lab}</div>
              <div className="font-semibold text-[#F0EFFF] group-hover:text-[#7C3AED] transition-colors mb-2">{item.name}</div>
              <div className="text-xs text-[#9898B8] leading-relaxed">{item.tag}</div>
              <div className="mt-3 text-xs text-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity">
                View details →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
