import Link from 'next/link'
import type { AIModel } from '@/types'

interface Props {
  model: AIModel
}

const providerBadge: Record<string, string> = {
  Anthropic: 'bg-violet-500/15 text-violet-300 border border-violet-500/20',
  OpenAI: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/20',
  Google: 'bg-blue-500/15 text-blue-300 border border-blue-500/20',
  Meta: 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20',
}

export default function ModelCard({ model }: Props) {
  return (
    <Link href={`/chat?model=${model.id}`} className="group block h-full">
      <div className="relative bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6 hover:border-violet-500/30 hover:bg-[#1A1A2E] hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 transition-all h-full overflow-hidden">
        {/* Background glow on hover */}
        <div className="absolute inset-0 bg-linear-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

        <div className="relative">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-[#F0EFFF] text-lg group-hover:text-violet-300 transition-colors">
                {model.name}
              </h3>
              <span className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full mt-1.5 ${providerBadge[model.provider] ?? 'bg-white/5 text-[#9898B8]'}`}>
                {model.provider}
              </span>
            </div>
            {model.badge && (
              <span className="text-xs font-bold px-2.5 py-1 bg-linear-to-r from-violet-500/20 to-cyan-500/20 border border-violet-500/20 text-violet-300 rounded-lg">
                {model.badge}
              </span>
            )}
          </div>

          <p className="text-sm text-[#9898B8] mb-4 leading-relaxed">{model.description}</p>

          {/* Capabilities */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {model.capabilities.map((cap) => (
              <span key={cap} className="text-xs px-2.5 py-1 bg-white/5 text-[#5A5A80] rounded-lg border border-[#1E1E35]">
                {cap}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-[#1E1E35] flex items-center justify-between">
            <span className="text-sm font-semibold text-violet-400 group-hover:text-violet-300">
              Try now →
            </span>
            <div className="w-6 h-6 rounded-full bg-violet-500/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-3 h-3 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
