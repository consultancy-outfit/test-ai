'use client'

import { useState, useEffect } from 'react'

interface AgentTemplate {
  id: string
  name: string
  description: string
  icon: string
  category: string
  steps: string[]
  tools: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  popular: boolean
}

const DIFFICULTY_COLORS = {
  beginner: 'text-green-400 bg-green-500/10 border-green-500/30',
  intermediate: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  advanced: 'text-red-400 bg-red-500/10 border-red-500/30',
}

const CATEGORIES = ['All', 'research', 'coding', 'writing', 'data', 'customer', 'workflow']

export default function AgentBuilder() {
  const [agents, setAgents] = useState<AgentTemplate[]>([])
  const [filtered, setFiltered] = useState<AgentTemplate[]>([])
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<AgentTemplate | null>(null)
  const [deployStep, setDeployStep] = useState(0)
  const [deploying, setDeploying] = useState(false)
  const [deployed, setDeployed] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/agents')
      .then(r => r.json())
      .then(d => { setAgents(d.agents); setFiltered(d.agents); setLoading(false) })
  }, [])

  useEffect(() => {
    setFiltered(category === 'All' ? agents : agents.filter(a => a.category === category))
  }, [category, agents])

  const startDeploy = (agent: AgentTemplate) => {
    setSelected(agent)
    setDeployStep(0)
    setDeployed(false)
  }

  const nextStep = () => {
    if (!selected) return
    if (deployStep < selected.steps.length - 1) {
      setDeployStep(s => s + 1)
    } else {
      setDeploying(true)
      setTimeout(() => { setDeploying(false); setDeployed(true) }, 1800)
    }
  }

  if (selected) {
    return (
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-2 text-[#9898B8] hover:text-[#F0EFFF] mb-8 transition-colors"
        >
          ← Back to templates
        </button>

        <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl">{selected.icon}</span>
            <div>
              <h2 className="text-2xl font-bold text-[#F0EFFF]">{selected.name}</h2>
              <p className="text-[#9898B8] text-sm mt-1">{selected.description}</p>
            </div>
          </div>

          {deployed ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-[#F0EFFF] mb-2">Agent Deployed!</h3>
              <p className="text-[#9898B8] mb-6">Your {selected.name} is now running and ready to work.</p>
              <button
                onClick={() => setSelected(null)}
                className="px-6 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-full font-medium transition-colors"
              >
                View all agents
              </button>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="flex gap-2 mb-8">
                {selected.steps.map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1.5 rounded-full transition-all ${
                      i <= deployStep ? 'bg-[#7C3AED]' : 'bg-[#1E1E35]'
                    }`}
                  />
                ))}
              </div>

              {/* Current step */}
              <div className="mb-8">
                <p className="text-[#9898B8] text-xs uppercase tracking-wider mb-2">
                  Step {deployStep + 1} of {selected.steps.length}
                </p>
                <h3 className="text-xl font-semibold text-[#F0EFFF] mb-4">
                  {selected.steps[deployStep]}
                </h3>

                {/* Simulated form for each step */}
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder={`Configure ${selected.steps[deployStep].toLowerCase()}...`}
                    className="w-full bg-[#0A0A12] border border-[#1E1E35] rounded-xl px-4 py-3 text-[#F0EFFF] placeholder-[#9898B8] focus:outline-none focus:border-[#7C3AED] transition-colors"
                  />
                  {deployStep === 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {selected.tools.map(tool => (
                        <label key={tool} className="flex items-center gap-3 bg-[#0A0A12] border border-[#1E1E35] rounded-xl p-3 cursor-pointer hover:border-[#7C3AED] transition-colors">
                          <input type="checkbox" defaultChecked className="accent-[#7C3AED]" />
                          <span className="text-[#F0EFFF] text-sm">{tool}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={nextStep}
                disabled={deploying}
                className="w-full py-3 bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white rounded-full font-semibold transition-all disabled:opacity-50"
              >
                {deploying ? 'Deploying...' : deployStep < selected.steps.length - 1 ? 'Next Step →' : 'Deploy Agent 🚀'}
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
              category === c
                ? 'bg-[#7C3AED] text-white'
                : 'bg-[#13131F] border border-[#1E1E35] text-[#9898B8] hover:border-[#7C3AED] hover:text-[#F0EFFF]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6 animate-pulse h-64" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(agent => (
            <div
              key={agent.id}
              className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6 flex flex-col gap-4 hover:border-[#7C3AED] transition-all group"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{agent.icon}</span>
                <div className="flex items-center gap-2">
                  {agent.popular && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      Popular
                    </span>
                  )}
                  <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${DIFFICULTY_COLORS[agent.difficulty]}`}>
                    {agent.difficulty}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-[#F0EFFF] font-semibold text-lg mb-2">{agent.name}</h3>
                <p className="text-[#9898B8] text-sm leading-relaxed">{agent.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {agent.tools.slice(0, 3).map(tool => (
                  <span key={tool} className="text-xs px-2 py-0.5 bg-[#0A0A12] border border-[#1E1E35] rounded-full text-[#9898B8]">
                    {tool}
                  </span>
                ))}
              </div>

              <button
                onClick={() => startDeploy(agent)}
                className="mt-auto w-full py-2.5 bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white rounded-full text-sm font-semibold transition-all"
              >
                Build Agent →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
