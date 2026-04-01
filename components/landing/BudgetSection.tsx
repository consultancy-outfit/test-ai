import Link from 'next/link'

const budgets = [
  {
    icon: '🆓',
    label: 'Free & Open Source',
    count: 12,
    description: 'Self-host or use for free',
    href: '/marketplace?budget=free',
    color: 'border-green-500/30 hover:border-green-500/60',
    accent: 'text-green-400',
  },
  {
    icon: '💸',
    label: 'Budget',
    sub: 'Under $0.50/1M',
    count: 8,
    description: 'Great quality, tiny cost',
    href: '/marketplace?budget=budget',
    color: 'border-blue-500/30 hover:border-blue-500/60',
    accent: 'text-blue-400',
  },
  {
    icon: '⚖️',
    label: 'Mid-Range',
    sub: '$1–$5/1M',
    count: 10,
    description: 'Best balance of cost and power',
    href: '/marketplace?budget=mid',
    color: 'border-[#7C3AED]/30 hover:border-[#7C3AED]/60',
    accent: 'text-[#7C3AED]',
  },
  {
    icon: '🏆',
    label: 'Premium',
    sub: '$5+/1M',
    count: 6,
    description: 'Frontier-grade capabilities',
    href: '/marketplace?budget=premium',
    color: 'border-yellow-500/30 hover:border-yellow-500/60',
    accent: 'text-yellow-400',
  },
]

export default function BudgetSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#0F0F1A]/50 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-emerald-400 uppercase tracking-[0.2em] mb-2">For every budget</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#F0EFFF]">Find Models by Budget</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {budgets.map(({ icon, label, sub, count, description, href, color, accent }) => (
            <Link
              key={label}
              href={href}
              className={`group bg-[#13131F] border ${color} rounded-2xl p-6 flex flex-col gap-3 transition-all hover:-translate-y-1`}
            >
              <span className="text-3xl">{icon}</span>
              <div>
                <div className={`text-2xl font-extrabold ${accent}`}>{count} models</div>
                <div className="font-semibold text-[#F0EFFF] mt-1">{label}</div>
                {sub && <div className={`text-sm ${accent} opacity-75`}>{sub}</div>}
              </div>
              <p className="text-sm text-[#9898B8]">{description}</p>
              <div className={`text-sm ${accent} opacity-0 group-hover:opacity-100 transition-opacity mt-auto`}>
                Browse options →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
