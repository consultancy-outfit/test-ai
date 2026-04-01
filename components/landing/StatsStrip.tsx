export default function StatsStrip() {
  const stats = [
    { value: '525+', label: 'AI Models' },
    { value: '82K', label: 'Builders' },
    { value: '28', label: 'AI Labs' },
    { value: '4.8 ⭐', label: 'Avg Rating' },
  ]
  return (
    <section className="border-y border-[#1E1E35] bg-[#0F0F1A]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#F0EFFF]">{value}</div>
              <div className="text-sm text-[#9898B8] mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
