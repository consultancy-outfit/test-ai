import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E35] bg-[#0A0A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-sm font-bold">N</div>
              <span className="font-bold text-lg text-[#F0EFFF]">TestAi</span>
            </div>
            <p className="text-sm text-[#9898B8] leading-relaxed max-w-xs">
              The AI model marketplace for builders. Discover, compare, and deploy the best AI models.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-[#F0EFFF] uppercase tracking-wider mb-4">Platform</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: '💬 Chat Hub', href: '/chat' },
                { label: '🛒 Marketplace', href: '/marketplace' },
                { label: '🔬 Discover New', href: '/research' },
                { label: '🤖 Agents', href: '/agents' },
              ].map(({ label, href }) => (
                <Link key={label} href={href} className="text-sm text-[#9898B8] hover:text-[#F0EFFF] transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-[#F0EFFF] uppercase tracking-wider mb-4">Resources</h4>
            <div className="flex flex-col gap-2.5">
              {['Models', 'Research', 'API', 'Docs', 'Changelog'].map(l => (
                <a key={l} href="#" className="text-sm text-[#9898B8] hover:text-[#F0EFFF] transition-colors">{l}</a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-[#F0EFFF] uppercase tracking-wider mb-4">Company</h4>
            <div className="flex flex-col gap-2.5">
              {['About', 'Privacy', 'Terms', 'Contact', 'Blog'].map(l => (
                <a key={l} href="#" className="text-sm text-[#9898B8] hover:text-[#F0EFFF] transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#1E1E35] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#5A5A80]">© 2025 TestAi. Powered by Claude &amp; top AI models.</p>
          <div className="flex items-center gap-4">
            <Link href="/chat" className="text-sm text-[#9898B8] hover:text-[#F0EFFF] transition-colors">Sign in</Link>
            <Link href="/chat" className="text-sm font-semibold text-white px-4 py-1.5 rounded-full bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 transition-all">
              Try free
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
