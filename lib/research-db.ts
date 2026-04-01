export interface ResearchArticle {
  id: string
  title: string
  summary: string
  lab: string
  labIcon: string
  category: 'model-release' | 'research' | 'benchmark' | 'safety' | 'product' | 'open-source'
  date: string
  readTime: string
  url: string
  tags: string[]
  trending: boolean
  featured: boolean
}

export const articles: ResearchArticle[] = [
  {
    id: 'claude-4-opus-release',
    title: 'Anthropic Releases Claude Opus 4 — Sets New SOTA on Reasoning Benchmarks',
    summary: 'Claude Opus 4 achieves state-of-the-art on MMLU, HumanEval, and MATH benchmarks while introducing extended thinking mode for complex multi-step problems.',
    lab: 'Anthropic', labIcon: '🟠',
    category: 'model-release',
    date: '2025-03-28', readTime: '5 min',
    url: '#', tags: ['claude', 'reasoning', 'benchmark', 'sota'],
    trending: true, featured: true,
  },
  {
    id: 'gpt5-announced',
    title: 'OpenAI Unveils GPT-5 with 1M Context Window and Agentic Capabilities',
    summary: 'GPT-5 introduces a 1M token context window, native tool orchestration, and a new "deep research" mode that autonomously browses the web and writes reports.',
    lab: 'OpenAI', labIcon: '⚫',
    category: 'model-release',
    date: '2025-03-25', readTime: '7 min',
    url: '#', tags: ['gpt-5', 'agents', 'context-window'],
    trending: true, featured: true,
  },
  {
    id: 'gemini-2-5-pro',
    title: 'Google DeepMind Launches Gemini 2.5 Pro — Best-in-Class on Video Understanding',
    summary: 'Gemini 2.5 Pro tops leaderboards for video understanding, mathematical reasoning, and long-document analysis with its upgraded 1M context window.',
    lab: 'Google', labIcon: '🔵',
    category: 'model-release',
    date: '2025-03-20', readTime: '6 min',
    url: '#', tags: ['gemini', 'video', 'long-context'],
    trending: true, featured: false,
  },
  {
    id: 'llama-4-open',
    title: 'Meta Releases Llama 4 — Open-Weights MoE Model Rivals Closed Frontiers',
    summary: 'Llama 4 Maverick uses a mixture-of-experts architecture and multimodal inputs to match GPT-4o performance at open-weights availability.',
    lab: 'Meta', labIcon: '🔷',
    category: 'open-source',
    date: '2025-03-18', readTime: '8 min',
    url: '#', tags: ['llama', 'open-source', 'moe', 'multimodal'],
    trending: true, featured: true,
  },
  {
    id: 'veo3-audio',
    title: 'Google Veo 3 Generates Video with Synchronized Audio and Speech',
    summary: 'Veo 3 is the first video generation model to produce fully synchronized audio — dialogue, sound effects, and background music — alongside photorealistic video.',
    lab: 'Google', labIcon: '🔵',
    category: 'model-release',
    date: '2025-03-15', readTime: '4 min',
    url: '#', tags: ['video', 'audio', 'veo', 'generation'],
    trending: false, featured: true,
  },
  {
    id: 'o3-math-benchmark',
    title: 'OpenAI o3 Achieves 96.7% on AIME — Near Human Expert Level in Mathematics',
    summary: 'The o3 reasoning model sets a new record on the American Invitational Mathematics Examination, approaching the performance of top human mathematicians.',
    lab: 'OpenAI', labIcon: '⚫',
    category: 'benchmark',
    date: '2025-03-12', readTime: '5 min',
    url: '#', tags: ['o3', 'reasoning', 'math', 'benchmark'],
    trending: false, featured: false,
  },
  {
    id: 'anthropic-safety-research',
    title: 'Anthropic Publishes Constitutional AI 2.0 — Scalable Oversight Framework',
    summary: 'New research from Anthropic demonstrates how Constitutional AI 2.0 enables AI systems to critique and revise their own outputs without human feedback.',
    lab: 'Anthropic', labIcon: '🟠',
    category: 'safety',
    date: '2025-03-10', readTime: '10 min',
    url: '#', tags: ['safety', 'constitutional-ai', 'alignment', 'research'],
    trending: false, featured: false,
  },
  {
    id: 'mistral-codestral-2',
    title: 'Mistral Releases Codestral 2 — 80+ Languages, Sub-100ms Code Completion',
    summary: 'Codestral 2 tops the BigCodeBench with support for 80+ programming languages and ultra-low latency completions, challenging GitHub Copilot.',
    lab: 'Mistral', labIcon: '🟣',
    category: 'model-release',
    date: '2025-03-08', readTime: '4 min',
    url: '#', tags: ['code', 'codestral', 'completion', 'mistral'],
    trending: false, featured: false,
  },
  {
    id: 'runway-gen4',
    title: 'Runway Gen-4 Brings Consistent Characters Across Video Scenes',
    summary: 'Gen-4 introduces character consistency, allowing the same person to appear across different scenes and camera angles without additional fine-tuning.',
    lab: 'RunwayML', labIcon: '🟢',
    category: 'product',
    date: '2025-03-05', readTime: '3 min',
    url: '#', tags: ['runway', 'video', 'characters', 'consistency'],
    trending: false, featured: false,
  },
  {
    id: 'elevenlabs-voice-cloning',
    title: 'ElevenLabs Turbo v3 Clones Any Voice from 3 Seconds of Audio',
    summary: 'The new Turbo v3 model reduces voice cloning sample requirements to just 3 seconds while adding real-time streaming with under 80ms first-byte latency.',
    lab: 'ElevenLabs', labIcon: '🟡',
    category: 'model-release',
    date: '2025-03-02', readTime: '4 min',
    url: '#', tags: ['voice', 'tts', 'cloning', 'real-time'],
    trending: true, featured: false,
  },
  {
    id: 'grok-4-realtime',
    title: 'xAI Grok 4 Adds Real-Time Web Search and X Integration',
    summary: 'Grok 4 now integrates live web search and real-time X/Twitter data, enabling it to answer questions about breaking news and trending topics.',
    lab: 'xAI', labIcon: '✖️',
    category: 'product',
    date: '2025-02-28', readTime: '3 min',
    url: '#', tags: ['grok', 'real-time', 'search', 'xai'],
    trending: false, featured: false,
  },
  {
    id: 'ai-agents-survey',
    title: 'The State of AI Agents 2025: From Chatbots to Autonomous Workers',
    summary: 'A comprehensive survey of 500 AI practitioners reveals how companies are deploying agents — what works, what fails, and where the industry is headed.',
    lab: 'TestAi Research', labIcon: '🔬',
    category: 'research',
    date: '2025-02-25', readTime: '15 min',
    url: '#', tags: ['agents', 'survey', 'enterprise', 'trends'],
    trending: true, featured: true,
  },
]

export const getFeaturedArticles = () => articles.filter(a => a.featured)
export const getTrendingArticles = () => articles.filter(a => a.trending)
export const getArticlesByCategory = (cat: string) => articles.filter(a => a.category === cat)
export const getArticleById = (id: string) => articles.find(a => a.id === id)
