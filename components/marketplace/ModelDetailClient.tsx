'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { ModelEntry } from '@/lib/models-db'

const TABS = ['Details', 'Pricing', 'How to Use', 'Prompt Guide', 'Agent Creation', 'Reviews'] as const
type Tab = typeof TABS[number]

const REVIEWS = [
  { author: 'Sarah K.', rating: 5, title: 'Exactly what I needed for production', date: '2 days ago', text: 'The quality is outstanding. I\'ve been using this for our enterprise RAG pipeline and the accuracy beats everything else I\'ve tried.' },
  { author: 'Tariq M.', rating: 5, title: 'Best model for complex reasoning tasks', date: '1 week ago', text: 'Switched from GPT-4 and haven\'t looked back. The reasoning quality is noticeably better on multi-step problems.' },
  { author: 'Priya N.', rating: 4, title: 'Great but pricing could be lower', date: '2 weeks ago', text: 'The model itself is excellent — fast, accurate, handles long contexts well. The only downside is the cost for high-volume use cases.' },
]

export default function ModelDetailClient({ model }: { model: ModelEntry }) {
  const [activeTab, setActiveTab] = useState<Tab>('Details')
  const [copied, setCopied] = useState(false)

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const pythonCode = `import anthropic

client = anthropic.Anthropic()

message = client.messages.create(
    model="${model.id}",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Hello, world!"}
    ]
)
print(message.content)`

  const stars = Math.round(model.rating)

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-[#9898B8] mb-8">
        <Link href="/marketplace" className="hover:text-[#F0EFFF] transition-colors">Marketplace</Link>
        <span>/</span>
        <span className="text-[#F0EFFF]">{model.name}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-6 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[#7C3AED]/30 to-[#06B6D4]/30 border border-[#1E1E35] flex items-center justify-center text-3xl shrink-0">
          {model.category === 'text' ? '💬' : model.category === 'multimodal' ? '🌐' : model.category === 'code' ? '💻' : model.category === 'image' ? '🖼️' : model.category === 'audio' ? '🎵' : '🎬'}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="text-[#9898B8] text-sm">{model.provider}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">Live</span>
            {model.badge && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#7C3AED]/20 text-[#7C3AED] border border-[#7C3AED]/30">{model.badge}</span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F0EFFF] mb-4">{model.name}</h1>
          <div className="flex flex-wrap gap-6">
            {model.contextWindow && (
              <div className="flex items-center gap-2">
                <span className="text-[#9898B8] text-sm">Context</span>
                <span className="text-[#06B6D4] font-semibold">{model.contextWindow}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-[#9898B8] text-sm">Input</span>
              <span className="text-[#F0EFFF] font-semibold">{model.pricing.input ?? model.pricing.note ?? 'Free'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">{'★'.repeat(stars)}</span>
              <span className="text-[#F0EFFF] font-semibold">{model.rating}</span>
              <span className="text-[#9898B8] text-sm">({model.reviews.toLocaleString()} reviews)</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <Link
            href="/chat"
            className="px-5 py-2.5 bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white font-semibold rounded-xl transition-all"
          >
            Try in Chat →
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#1E1E35] mb-8 overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
              activeTab === tab
                ? 'border-[#7C3AED] text-[#7C3AED]'
                : 'border-transparent text-[#9898B8] hover:text-[#F0EFFF]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'Details' && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-[#F0EFFF] mb-3">About {model.name}</h2>
              <p className="text-[#9898B8] leading-relaxed">{model.description}</p>
            </div>

            {/* Capabilities */}
            <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-[#F0EFFF] mb-4">Capabilities</h2>
              <div className="grid grid-cols-2 gap-3">
                {model.capabilities.map(cap => (
                  <div key={cap} className="flex items-center gap-2 text-sm text-[#9898B8]">
                    <span className="text-[#7C3AED]">✓</span> {cap}
                  </div>
                ))}
              </div>
            </div>

            {/* Benchmarks */}
            <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-[#F0EFFF] mb-4">Benchmark Scores</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'MMLU', score: (model.rating * 17.5).toFixed(1) },
                  { label: 'HumanEval', score: (model.rating * 18.2).toFixed(1) },
                  { label: 'MATH', score: (model.rating * 15.8).toFixed(1) },
                  { label: 'Overall', score: `${model.rating}⭐` },
                ].map(({ label, score }) => (
                  <div key={label} className="bg-[#0A0A12] border border-[#1E1E35] rounded-xl p-4 text-center">
                    <div className="text-lg font-bold text-[#F0EFFF]">{score}</div>
                    <div className="text-xs text-[#9898B8] mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-[#F0EFFF] uppercase tracking-wider mb-4">Quick Facts</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#9898B8]">Provider</span>
                  <span className="text-[#F0EFFF]">{model.provider}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#9898B8]">Category</span>
                  <span className="text-[#F0EFFF] capitalize">{model.category}</span>
                </div>
                {model.contextWindow && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#9898B8]">Context</span>
                    <span className="text-[#06B6D4] font-mono">{model.contextWindow}</span>
                  </div>
                )}
                {model.speed && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#9898B8]">Speed</span>
                    <span className="text-[#F0EFFF]">{model.speed}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-[#9898B8]">Free tier</span>
                  <span className={model.pricing.free ? 'text-green-400' : 'text-[#9898B8]'}>
                    {model.pricing.free ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-[#F0EFFF] uppercase tracking-wider mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {model.tags.map(tag => (
                  <span key={tag} className="text-xs px-2.5 py-1 bg-[#0A0A12] border border-[#1E1E35] rounded-full text-[#9898B8]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Pricing' && (
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: 'Pay-per-use',
              price: model.pricing.input ?? 'Free',
              output: model.pricing.output ?? '—',
              context: model.contextWindow ?? '—',
              rateLimit: '500 RPM',
              support: 'Standard',
              commitment: 'No commitment',
              highlight: false,
            },
            {
              name: 'Pro Subscription',
              price: '$49/mo',
              output: model.pricing.output ? `~${model.pricing.output} (discounted)` : '—',
              context: model.contextWindow ?? '—',
              rateLimit: '3,000 RPM',
              support: 'Priority',
              commitment: 'Monthly',
              highlight: true,
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              output: 'Volume discounts',
              context: model.contextWindow ?? '—',
              rateLimit: 'Unlimited',
              support: 'Dedicated CSM',
              commitment: 'Annual',
              highlight: false,
            },
          ].map(tier => (
            <div
              key={tier.name}
              className={`bg-[#13131F] border rounded-2xl p-6 flex flex-col gap-4 ${
                tier.highlight ? 'border-[#7C3AED] shadow-lg shadow-[#7C3AED]/10' : 'border-[#1E1E35]'
              }`}
            >
              {tier.highlight && (
                <span className="text-xs px-2.5 py-1 bg-[#7C3AED] text-white rounded-full self-start font-medium">Recommended</span>
              )}
              <div>
                <h3 className="text-lg font-bold text-[#F0EFFF]">{tier.name}</h3>
                <div className="text-2xl font-extrabold text-[#7C3AED] mt-1">{tier.price}</div>
                {tier.name === 'Pay-per-use' && <div className="text-xs text-[#9898B8]">per 1M input tokens</div>}
              </div>
              <div className="space-y-2 flex-1">
                {[
                  { label: 'Output', val: tier.output },
                  { label: 'Context', val: tier.context },
                  { label: 'Rate limit', val: tier.rateLimit },
                  { label: 'Support', val: tier.support },
                  { label: 'Commitment', val: tier.commitment },
                ].map(({ label, val }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#9898B8]">{label}</span>
                    <span className="text-[#F0EFFF]">{val}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/chat"
                className={`text-center py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tier.highlight
                    ? 'bg-linear-to-r from-[#7C3AED] to-[#4F46E5] text-white hover:opacity-90'
                    : 'border border-[#1E1E35] text-[#9898B8] hover:border-[#7C3AED] hover:text-[#F0EFFF]'
                }`}
              >
                {tier.name === 'Enterprise' ? 'Contact sales' : 'Get started'}
              </Link>
            </div>
          ))}
          <div className="md:col-span-3 bg-[#13131F] border border-[#1E1E35] rounded-xl px-5 py-3 text-sm text-[#9898B8]">
            💡 Free tier available: 100K tokens/month with a free account.
          </div>
        </div>
      )}

      {activeTab === 'How to Use' && (
        <div className="max-w-3xl space-y-6">
          {[
            { step: 1, title: 'Get API Access', desc: 'Sign up at TestAi and grab your API key from the dashboard.' },
            { step: 2, title: 'Choose an integration', desc: 'Use our REST API, official SDKs (Python, TypeScript, Go), or no-code connectors for Zapier and Make.' },
            { step: 3, title: 'Understand input/output formats', desc: 'Send messages as an array of role/content objects. The model returns structured text or JSON.' },
            { step: 4, title: 'Set parameters', desc: 'Configure max_tokens, temperature (0–1), and system prompt to tune behavior for your use case.' },
            { step: 5, title: 'Test in Playground', desc: 'Use the TestAi playground to iterate quickly before writing code.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="flex gap-4 bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-sm font-bold shrink-0">
                {step}
              </div>
              <div>
                <h3 className="font-semibold text-[#F0EFFF] mb-1">{title}</h3>
                <p className="text-sm text-[#9898B8] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}

          <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-[#F0EFFF]">Python Example</h3>
              <button
                onClick={() => copyCode(pythonCode)}
                className="text-xs px-3 py-1.5 bg-[#0A0A12] border border-[#1E1E35] rounded-lg text-[#9898B8] hover:text-[#F0EFFF] transition-colors"
              >
                {copied ? '✓ Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="text-sm text-[#9898B8] overflow-x-auto bg-[#0A0A12] rounded-xl p-4 border border-[#1E1E35]">
              <code>{pythonCode}</code>
            </pre>
          </div>
        </div>
      )}

      {activeTab === 'Prompt Guide' && (
        <div className="max-w-3xl space-y-6">
          <p className="text-[#9898B8]">Best practices for getting great results from {model.name}.</p>
          {[
            {
              title: 'Be explicit about format',
              tip: 'Tell the model exactly what format you want the output in.',
              example: `"Return a JSON object with keys: title, summary, tags[]"`,
            },
            {
              title: 'Assign a role',
              tip: 'Giving the model a persona improves consistency and tone.',
              example: `"You are a senior software engineer specializing in TypeScript and React."`,
            },
            {
              title: 'Chain-of-thought for complex tasks',
              tip: 'Ask the model to reason step-by-step before giving its final answer.',
              example: `"Think through this problem step by step before giving your final answer."`,
            },
            {
              title: 'Use few-shot examples',
              tip: 'Provide 2–3 examples of input/output pairs to guide the model.',
              example: `"Input: 'Paris is the capital of France' → Output: {city: 'Paris', country: 'France'}"`,
            },
          ].map(({ title, tip, example }) => (
            <div key={title} className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <h3 className="font-semibold text-[#F0EFFF] mb-2">{title}</h3>
              <p className="text-sm text-[#9898B8] mb-3">{tip}</p>
              <div className="flex items-start justify-between gap-4 bg-[#0A0A12] border border-[#1E1E35] rounded-xl p-4">
                <code className="text-sm text-[#06B6D4] flex-1">{example}</code>
                <button
                  onClick={() => copyCode(example)}
                  className="text-xs text-[#9898B8] hover:text-[#F0EFFF] shrink-0"
                >
                  Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Agent Creation' && (
        <div className="max-w-3xl space-y-6">
          <p className="text-[#9898B8]">Build an autonomous agent powered by {model.name}.</p>
          {[
            { step: 1, title: 'Define purpose and goals', desc: 'Write a clear system prompt describing what your agent does, its persona, and what it should never do.' },
            { step: 2, title: 'Create system prompt', desc: 'Include role, context, output format requirements, and any constraints. Keep it under 2000 tokens.' },
            { step: 3, title: 'Connect tools/APIs', desc: 'Give your agent tools: web search, code execution, file reading, or custom API calls via function calling.' },
            { step: 4, title: 'Set up memory/context', desc: 'Use vector stores for long-term memory or summarization to compress conversation history.' },
            { step: 5, title: 'Test and iterate', desc: 'Run adversarial inputs. Check edge cases. Refine prompts until behavior is consistent.' },
            { step: 6, title: 'Deploy and monitor', desc: 'Set up logging, rate limits, and cost alerts. Monitor token usage and response quality over time.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="flex gap-4 bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <div className="w-8 h-8 rounded-full bg-[#06B6D4] flex items-center justify-center text-[#0A0A12] text-sm font-bold shrink-0">
                {step}
              </div>
              <div>
                <h3 className="font-semibold text-[#F0EFFF] mb-1">{title}</h3>
                <p className="text-sm text-[#9898B8] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
          <div className="flex gap-4">
            <Link href="/agents" className="flex-1 text-center py-3 bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white font-semibold rounded-xl transition-all">
              Open Agent Builder →
            </Link>
            <Link href="/chat" className="flex-1 text-center py-3 border border-[#1E1E35] text-[#9898B8] hover:text-[#F0EFFF] hover:border-[#7C3AED] font-semibold rounded-xl transition-all">
              Ask in Chat Hub
            </Link>
          </div>
        </div>
      )}

      {activeTab === 'Reviews' && (
        <div className="max-w-3xl space-y-8">
          {/* Rating breakdown */}
          <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
            <div className="flex items-start gap-8">
              <div className="text-center">
                <div className="text-5xl font-extrabold text-[#F0EFFF]">{model.rating}</div>
                <div className="text-yellow-400 text-lg mt-1">{'★'.repeat(stars)}</div>
                <div className="text-xs text-[#9898B8] mt-1">{model.reviews.toLocaleString()} reviews</div>
              </div>
              <div className="flex-1 space-y-2">
                {[
                  { label: '5★', pct: 72 },
                  { label: '4★', pct: 20 },
                  { label: '3★', pct: 6 },
                  { label: '1–2★', pct: 2 },
                ].map(({ label, pct }) => (
                  <div key={label} className="flex items-center gap-3 text-sm">
                    <span className="text-[#9898B8] w-8">{label}</span>
                    <div className="flex-1 bg-[#0A0A12] rounded-full h-2">
                      <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-[#9898B8] w-8 text-right">{pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          {REVIEWS.map(rev => (
            <div key={rev.author} className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#7C3AED] to-[#06B6D4] flex items-center justify-center text-white text-sm font-bold">
                      {rev.author[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-[#F0EFFF] text-sm">{rev.author}</div>
                      <div className="text-xs text-[#9898B8]">{rev.date}</div>
                    </div>
                  </div>
                </div>
                <div className="text-yellow-400">{'★'.repeat(rev.rating)}</div>
              </div>
              <h4 className="font-semibold text-[#F0EFFF] mb-2">{rev.title}</h4>
              <p className="text-sm text-[#9898B8] leading-relaxed">{rev.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
