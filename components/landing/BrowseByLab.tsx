import Link from 'next/link'

const labData = [
  { lab: 'OpenAI', icon: '⚡', count: 4, slug: 'OpenAI' },
  { lab: 'Anthropic', icon: '🟠', count: 3, slug: 'Anthropic' },
  { lab: 'Google DeepMind', icon: '🔵', count: 5, slug: 'Google+DeepMind' },
  { lab: 'xAI', icon: '✖️', count: 2, slug: 'xAI' },
  { lab: 'DeepSeek', icon: '💻', count: 3, slug: 'DeepSeek' },
  { lab: 'Meta', icon: '🦙', count: 2, slug: 'Meta' },
  { lab: 'Alibaba', icon: '🀄', count: 2, slug: 'Alibaba' },
  { lab: 'Mistral', icon: '🌀', count: 3, slug: 'Mistral' },
  { lab: 'NVIDIA NIM', icon: '🟢', count: 4, slug: 'NVIDIA+NIM' },
  { lab: 'Zhipu', icon: '🔷', count: 3, slug: 'Zhipu' },
  { lab: 'Moonshot', icon: '🌙', count: 2, slug: 'Moonshot' },
  { lab: 'ElevenLabs', icon: '🎙️', count: 1, slug: 'ElevenLabs' },
  { lab: 'RunwayML', icon: '🎬', count: 1, slug: 'RunwayML' },
  { lab: 'Stability AI', icon: '🎨', count: 2, slug: 'Stability+AI' },
  { lab: 'Cohere', icon: '🔗', count: 1, slug: 'Cohere' },
]

export default function BrowseByLab() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold text-cyan-400 uppercase tracking-[0.2em] mb-2">Every major provider</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">Browse by AI Lab</h2>
          </div>
          <Link href="/marketplace" className="text-sm text-[#9898B8] hover:text-[#7C3AED] transition-colors hidden sm:block">
            See all labs →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {labData.map(({ lab, icon, count, slug }) => (
            <Link
              key={lab}
              href={`/marketplace?lab=${slug}`}
              className="group bg-[#13131F] border border-[#1E1E35] rounded-xl p-4 flex flex-col items-center gap-2 hover:border-[#7C3AED]/50 hover:bg-[#1A1A2E] transition-all text-center"
            >
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-semibold text-[#F0EFFF] group-hover:text-[#7C3AED] transition-colors leading-tight">{lab}</span>
              <span className="text-xs text-[#9898B8]">{count} model{count !== 1 ? 's' : ''}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
