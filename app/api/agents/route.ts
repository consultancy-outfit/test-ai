import { NextResponse } from 'next/server'

export interface AgentTemplate {
  id: string
  name: string
  description: string
  icon: string
  category: 'research' | 'coding' | 'writing' | 'data' | 'customer' | 'workflow'
  steps: string[]
  tools: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  popular: boolean
}

const agentTemplates: AgentTemplate[] = [
  {
    id: 'research-agent',
    name: 'Research Agent',
    description: 'Autonomously searches the web, synthesizes information, and writes comprehensive research reports.',
    icon: '🔬',
    category: 'research',
    steps: ['Define research goal', 'Configure search tools', 'Set output format', 'Deploy agent'],
    tools: ['Web search', 'Document analysis', 'Citation generator', 'Report writer'],
    difficulty: 'beginner',
    popular: true,
  },
  {
    id: 'code-reviewer',
    name: 'Code Review Agent',
    description: 'Automatically reviews pull requests, identifies bugs, suggests improvements, and enforces code standards.',
    icon: '💻',
    category: 'coding',
    steps: ['Connect repository', 'Set review criteria', 'Configure notifications', 'Enable auto-review'],
    tools: ['GitHub API', 'Static analysis', 'Test runner', 'Comment poster'],
    difficulty: 'intermediate',
    popular: true,
  },
  {
    id: 'content-writer',
    name: 'Content Writer Agent',
    description: 'Creates blog posts, social media content, and marketing copy tailored to your brand voice.',
    icon: '✍️',
    category: 'writing',
    steps: ['Set brand guidelines', 'Define content types', 'Configure tone', 'Schedule publishing'],
    tools: ['SEO analyzer', 'Tone checker', 'Image suggester', 'CMS connector'],
    difficulty: 'beginner',
    popular: true,
  },
  {
    id: 'data-analyst',
    name: 'Data Analysis Agent',
    description: 'Connects to your data sources, runs analysis, generates charts, and delivers insights on schedule.',
    icon: '📊',
    category: 'data',
    steps: ['Connect data sources', 'Define KPIs', 'Build dashboards', 'Set alert thresholds'],
    tools: ['SQL executor', 'Chart generator', 'Anomaly detector', 'Report scheduler'],
    difficulty: 'advanced',
    popular: false,
  },
  {
    id: 'customer-support',
    name: 'Customer Support Agent',
    description: 'Handles tier-1 support tickets, answers FAQs, escalates complex issues, and learns from interactions.',
    icon: '🎧',
    category: 'customer',
    steps: ['Upload knowledge base', 'Set escalation rules', 'Configure channels', 'Train on past tickets'],
    tools: ['Ticket system', 'Knowledge base', 'Sentiment analyzer', 'Escalation router'],
    difficulty: 'intermediate',
    popular: true,
  },
  {
    id: 'workflow-automator',
    name: 'Workflow Automator',
    description: 'Connects your apps and automates multi-step workflows without writing code.',
    icon: '⚡',
    category: 'workflow',
    steps: ['Map workflow steps', 'Connect integrations', 'Set triggers', 'Test and deploy'],
    tools: ['Zapier connector', 'Webhook handler', 'Email sender', 'Slack notifier'],
    difficulty: 'beginner',
    popular: false,
  },
  {
    id: 'market-monitor',
    name: 'Market Monitor Agent',
    description: 'Tracks competitor pricing, monitors market trends, and alerts you to opportunities.',
    icon: '📈',
    category: 'research',
    steps: ['Add competitors', 'Set metrics to track', 'Configure alerts', 'Schedule reports'],
    tools: ['Web scraper', 'Price tracker', 'Trend analyzer', 'Alert system'],
    difficulty: 'intermediate',
    popular: false,
  },
  {
    id: 'devops-agent',
    name: 'DevOps Agent',
    description: 'Monitors deployments, responds to incidents, scales infrastructure, and writes post-mortems.',
    icon: '🚀',
    category: 'coding',
    steps: ['Connect cloud account', 'Define SLOs', 'Set runbooks', 'Enable auto-remediation'],
    tools: ['Cloud APIs', 'Log analyzer', 'Metric monitor', 'PagerDuty connector'],
    difficulty: 'advanced',
    popular: false,
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const popular = searchParams.get('popular')
  const difficulty = searchParams.get('difficulty')

  let results = agentTemplates

  if (category) results = results.filter(a => a.category === category)
  if (popular === 'true') results = results.filter(a => a.popular)
  if (difficulty) results = results.filter(a => a.difficulty === difficulty)

  return NextResponse.json({ agents: results, total: results.length })
}
