export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface Feature {
  id: string
  title: string
  description: string
  icon: string
  systemPrompt: string
  color: string
}

export interface AIModel {
  id: string
  name: string
  provider: string
  description: string
  badge?: string
  capabilities: string[]
}

export interface ChatRequest {
  messages: { role: 'user' | 'assistant'; content: string }[]
  featureId?: string
  model?: string
}

export interface ChatResponse {
  content: string
  error?: string
}
