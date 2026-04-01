import { getFeatureById } from '@/lib/data'
import type { ChatRequest } from '@/types'

// ── Static fallback responses when no API key is configured ──────────────────
const FEATURE_RESPONSES: Record<string, string[]> = {
  'text-writer': [
    "Here's a polished draft for you:\n\n**Introduction**\nAI has transformed how we approach content creation. With the right prompts, you can generate compelling narratives, persuasive copy, and informative articles in seconds.\n\n**Key Points**\n- Clear, concise language resonates best\n- Structure your content with headers and bullets\n- Always review and personalize AI-generated text\n\nWould you like me to expand any section or adjust the tone?",
    "I've crafted this for you:\n\nThe future belongs to those who embrace change. In a world where technology evolves daily, staying ahead means staying curious. Whether you're writing for a blog, a pitch deck, or a product page — great writing always starts with a clear idea.\n\nWant me to rewrite this in a different style?",
  ],
  'code-helper': [
    "Here's a clean implementation:\n\n```typescript\nfunction debounce<T extends (...args: unknown[]) => void>(\n  fn: T,\n  delay: number\n): (...args: Parameters<T>) => void {\n  let timer: ReturnType<typeof setTimeout>\n  return (...args) => {\n    clearTimeout(timer)\n    timer = setTimeout(() => fn(...args), delay)\n  }\n}\n\n// Usage\nconst handleSearch = debounce((query: string) => {\n  console.log('Searching:', query)\n}, 300)\n```\n\nThis debounce utility prevents excessive function calls. Let me know if you need a different pattern.",
    "Here's the solution:\n\n```python\ndef binary_search(arr: list, target: int) -> int:\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\n# O(log n) time complexity, O(1) space\nprint(binary_search([1, 3, 5, 7, 9, 11], 7))  # → 3\n```",
  ],
  'image-prompt': [
    "Here's a detailed image prompt:\n\n**Prompt:** A cinematic aerial view of a futuristic city at golden hour, towering glass skyscrapers reflecting amber sunlight, flying vehicles weaving between buildings, volumetric clouds in a violet-hued sky, photorealistic, 8K, shot on Hasselblad, depth of field, bokeh\n\n**Negative prompt:** blurry, cartoon, low quality, watermark\n\nThis works great with Midjourney, DALL-E 3, or Stable Diffusion.",
  ],
  'summarizer': [
    "Here's a concise summary:\n\n**Key Points:**\n1. The main argument centers on the relationship between technology adoption and productivity\n2. Three case studies demonstrate measurable ROI within 6–12 months\n3. Implementation challenges include change management and training costs\n4. The authors recommend a phased rollout strategy\n\n**Bottom line:** Organizations that invest in structured AI adoption outperform peers by 23% on key efficiency metrics within one year.",
  ],
  'translator': [
    "**Translation (Spanish → English):**\n\n*Original:* \"La inteligencia artificial está transformando cada industria.\"\n*Translation:* \"Artificial intelligence is transforming every industry.\"\n\n**Translation (English → French):**\n\"L'intelligence artificielle transforme chaque industrie.\"\n\n**Translation (English → Arabic):**\n\"يُحوّل الذكاء الاصطناعي كل صناعة.\"\n\nNeed translation into another language?",
  ],
}

const GENERIC_RESPONSES = [
  "That's a great question! Here's my take:\n\nAI models have become incredibly capable at understanding context and nuance. The key is learning how to prompt them effectively — being specific about what you want, the format you prefer, and the tone that fits your audience.\n\nWould you like me to elaborate on any aspect of this?",
  "Here's what I think:\n\nThe most effective way to leverage AI is to treat it as a collaborative partner rather than a magic box. Start with a clear goal, iterate on your prompts, and always apply your own judgment to the output.\n\n**Tips for better results:**\n- Be specific and detailed in your requests\n- Provide context and examples when possible\n- Break complex tasks into smaller steps\n\nWhat else would you like to explore?",
  "Interesting! Let me break this down:\n\n**Short answer:** It depends on your use case, but the trend is clear — AI-assisted workflows are becoming the standard for high-output teams.\n\n**Longer answer:** The models available today (GPT-5, Claude Opus 4.6, Gemini 3.1 Pro) have crossed a threshold where they can handle genuinely complex tasks — from writing production code to analyzing legal documents.\n\nCan I help you with a specific task?",
  "Great question. Here's a structured response:\n\n1. **Define your goal** — What outcome are you trying to achieve?\n2. **Choose the right model** — Different models excel at different tasks\n3. **Craft your prompt** — Be explicit about format, tone, and constraints\n4. **Iterate** — Refine based on the output you receive\n\nWould you like me to walk through any of these steps in more detail?",
  "Here's a helpful overview:\n\nThe AI landscape in 2025 is defined by a few key shifts:\n- **Reasoning models** (o3, DeepSeek R1) that think step-by-step before answering\n- **Multimodal models** that understand text, images, audio, and video\n- **Long-context models** (Gemini, Kimi) that can process entire books in one shot\n- **Open-source parity** — Llama 4 and DeepSeek now rival closed frontier models\n\nWhat aspect would you like to dig into?",
]

function getStaticResponse(userMessage: string, featureId?: string): string {
  const msg = userMessage.toLowerCase()

  // Feature-specific responses
  if (featureId && FEATURE_RESPONSES[featureId]) {
    const pool = FEATURE_RESPONSES[featureId]
    return pool[Math.floor(Math.random() * pool.length)]
  }

  // Keyword-based responses
  if (msg.includes('code') || msg.includes('function') || msg.includes('bug') || msg.includes('error')) {
    const pool = FEATURE_RESPONSES['code-helper']
    return pool[Math.floor(Math.random() * pool.length)]
  }
  if (msg.includes('translate') || msg.includes('french') || msg.includes('spanish') || msg.includes('arabic')) {
    return FEATURE_RESPONSES['translator'][0]
  }
  if (msg.includes('summarize') || msg.includes('summary') || msg.includes('tldr')) {
    return FEATURE_RESPONSES['summarizer'][0]
  }
  if (msg.includes('image') || msg.includes('picture') || msg.includes('photo') || msg.includes('draw')) {
    return FEATURE_RESPONSES['image-prompt'][0]
  }
  if (msg.includes('write') || msg.includes('article') || msg.includes('essay') || msg.includes('blog')) {
    const pool = FEATURE_RESPONSES['text-writer']
    return pool[Math.floor(Math.random() * pool.length)]
  }
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return "Hello! 👋 I'm the TestAi assistant. I can help you with writing, coding, translation, summarization, image prompts, and much more.\n\nWhat would you like to create today?"
  }
  if (msg.includes('model') || msg.includes('gpt') || msg.includes('claude') || msg.includes('gemini')) {
    return "Great topic! Here's a quick comparison of today's top models:\n\n| Model | Best For | Context |\n|-------|----------|--------|\n| Claude Opus 4.6 | Deep research | 200K |\n| GPT-5.4 | Agentic tasks | 1M |\n| Gemini 3.1 Pro | Long docs + video | 1M |\n| DeepSeek V3 | Cost-efficient coding | 128K |\n| Llama 4 Maverick | Open-source | 1M |\n\nHead to the [Marketplace](/marketplace) to compare pricing and benchmarks in detail."
  }

  // Default generic response
  return GENERIC_RESPONSES[Math.floor(Math.random() * GENERIC_RESPONSES.length)]
}

// ── Route handler ─────────────────────────────────────────────────────────────
export async function POST(request: Request) {
  try {
    const body: ChatRequest = await request.json()
    const { messages, featureId } = body

    const apiKey = process.env.ANTHROPIC_API_KEY

    // No API key — return smart static response
    if (!apiKey || apiKey === 'your-anthropic-api-key-here') {
      const lastUserMessage = [...messages].reverse().find(m => m.role === 'user')?.content ?? ''
      const content = getStaticResponse(lastUserMessage, featureId)
      return Response.json({ content, demo: true })
    }

    // Real Anthropic API call
    const feature = featureId ? getFeatureById(featureId) : null
    const systemPrompt = feature?.systemPrompt ?? 'You are a helpful, knowledgeable AI assistant. Provide clear, accurate, and thoughtful responses.'

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 2048,
        system: systemPrompt,
        messages: messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      // On API error, fall back to static response
      const lastUserMessage = [...messages].reverse().find(m => m.role === 'user')?.content ?? ''
      const content = getStaticResponse(lastUserMessage, featureId)
      console.error('Anthropic API error:', (err as { error?: { message?: string } }).error?.message)
      return Response.json({ content, demo: true })
    }

    const data = await response.json() as {
      content: { type: string; text: string }[]
    }
    const content = data.content?.[0]?.text ?? ''

    return Response.json({ content })
  } catch (err) {
    console.error('Chat API error:', err)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
