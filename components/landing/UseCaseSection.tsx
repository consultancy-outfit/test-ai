import Link from 'next/link'

const useCases = [
  { icon: '💻', title: 'Code Generation', href: '/marketplace?category=code&q=code' },
  { icon: '🎨', title: 'Image Generation', href: '/marketplace?category=image' },
  { icon: '🤖', title: 'AI Agents', href: '/agents' },
  { icon: '📄', title: 'Document Analysis', href: '/marketplace?q=document' },
  { icon: '🎬', title: 'Video Generation', href: '/marketplace?category=video' },
  { icon: '🔊', title: 'Voice & Audio', href: '/marketplace?category=audio' },
  { icon: '🌍', title: 'Multilingual', href: '/marketplace?q=multilingual' },
  { icon: '🔢', title: 'Math & Research', href: '/marketplace?q=math' },
]

export default function UseCaseSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-[#7C3AED] uppercase tracking-[0.2em] mb-2">Any workflow</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">Quick-Start by Use Case</h2>
          <p className="text-[#9898B8] mt-3 max-w-md mx-auto">Jump straight to the models built for what you need.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {useCases.map(({ icon, title, href }) => (
            <Link
              key={title}
              href={href}
              className="group bg-[#13131F] border border-[#1E1E35] rounded-2xl p-5 flex flex-col items-center gap-3 hover:border-[#7C3AED]/50 hover:bg-[#1A1A2E] hover:-translate-y-1 transition-all text-center"
            >
              <span className="text-3xl">{icon}</span>
              <span className="text-sm font-semibold text-[#F0EFFF] group-hover:text-[#7C3AED] transition-colors">{title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
