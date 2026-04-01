import Link from 'next/link'

const flagships = [
  { name: 'Claude Opus 4.6', lab: 'Anthropic', context: '200K', input: '$15', output: '$75', multimodal: false, speed: 'Medium', bestFor: 'Deep research', id: 'claude-opus-4-6' },
  { name: 'Claude Sonnet 4.6', lab: 'Anthropic', context: '200K', input: '$3', output: '$15', multimodal: false, speed: 'Fast', bestFor: 'Production apps', id: 'claude-sonnet-4-6' },
  { name: 'Gemini 3.1 Pro', lab: 'Google DeepMind', context: '1M', input: '$3.50', output: '$10.50', multimodal: true, speed: 'Fast', bestFor: 'Long documents', id: 'gemini-3-1-pro' },
  { name: 'GPT-5.4', lab: 'OpenAI', context: '1M', input: '$25', output: '$100', multimodal: true, speed: 'Medium', bestFor: 'Complex tasks', id: 'gpt-5-4' },
  { name: 'Grok-4-1 Fast', lab: 'xAI', context: '256K', input: '$3', output: '$15', multimodal: false, speed: 'Ultra-fast', bestFor: 'Real-time search', id: 'grok-4-1-fast' },
  { name: 'Llama 4 Maverick', lab: 'Meta', context: '1M', input: 'Free', output: 'Free', multimodal: true, speed: 'Fast', bestFor: 'Open-source apps', id: 'llama-4-maverick' },
  { name: 'Devstral 2', lab: 'Mistral', context: '256K', input: '$0.30', output: '$0.90', multimodal: false, speed: 'Ultra-fast', bestFor: 'Agentic coding', id: 'devstral-2' },
]

export default function ComparisonTable() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0F0F1A]/50 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-bold text-violet-400 uppercase tracking-[0.2em] mb-2">Side-by-side</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">Flagship Model Comparison</h2>
          </div>
          <Link href="/marketplace" className="text-sm text-[#9898B8] hover:text-[#7C3AED] transition-colors hidden sm:block">
            Compare all →
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#1E1E35]">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-[#1E1E35] bg-[#0F0F1A]">
                {['Model', 'Lab', 'Context', 'Input $/1M', 'Output $/1M', 'Multimodal', 'Speed', 'Best For'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-[#9898B8] uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {flagships.map((m, i) => (
                <tr
                  key={m.id}
                  className={`border-b border-[#1E1E35] hover:bg-[#1A1A2E] transition-colors ${i % 2 === 0 ? 'bg-[#13131F]' : 'bg-[#0F0F1A]'}`}
                >
                  <td className="px-4 py-3">
                    <Link href={`/marketplace/${m.id}`} className="text-[#F0EFFF] font-semibold hover:text-[#7C3AED] transition-colors text-sm whitespace-nowrap">
                      {m.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[#9898B8] text-sm whitespace-nowrap">{m.lab}</td>
                  <td className="px-4 py-3">
                    <span className="text-[#06B6D4] text-sm font-mono">{m.context}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#F0EFFF] font-mono">{m.input}</td>
                  <td className="px-4 py-3 text-sm text-[#F0EFFF] font-mono">{m.output}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${m.multimodal ? 'bg-green-500/20 text-green-400' : 'bg-[#1E1E35] text-[#9898B8]'}`}>
                      {m.multimodal ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      m.speed === 'Ultra-fast' ? 'bg-[#7C3AED]/20 text-[#7C3AED]' :
                      m.speed === 'Fast' ? 'bg-cyan-500/20 text-[#06B6D4]' :
                      m.speed === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>{m.speed}</span>
                  </td>
                  <td className="px-4 py-3 text-[#9898B8] text-sm">{m.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
