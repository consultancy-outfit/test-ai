'use client'

import { useRouter } from 'next/navigation'
import { features } from '@/lib/data'

export default function FeatureGrid() {
  const router = useRouter()

  return (
    <section id="features" className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {features.map((feature) => (
            <button
              key={feature.id}
              onClick={() => router.push(`/chat?feature=${feature.id}`)}
              className="group relative flex flex-col items-center gap-3 p-4 bg-[#13131F] border border-[#1E1E35] rounded-2xl hover:border-violet-500/40 hover:bg-[#1A1A2E] hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10 transition-all text-center"
            >
              {/* Hover glow dot */}
              <div className="absolute inset-0 rounded-2xl bg-linear-to-b from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <span className="relative text-xs font-semibold text-[#9898B8] group-hover:text-[#F0EFFF] leading-tight transition-colors">
                {feature.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
