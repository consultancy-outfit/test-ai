'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import { getFeatureById } from '@/lib/data'
import { allModels } from '@/lib/models-db'
import type { Message } from '@/types'

// ─── SpeechRecognition shim ───────────────────────────────────────────────────
interface SpeechRec {
  continuous: boolean; interimResults: boolean; lang: string
  start: () => void; stop: () => void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null; onend: (() => void) | null
}

// ─── Guided discovery data ────────────────────────────────────────────────────
const TILES = [
  { id: 'write', icon: '✍️', label: 'Write content', sub: 'Emails, posts, stories' },
  { id: 'images', icon: '🎨', label: 'Create images', sub: 'Art, photos, designs' },
  { id: 'build', icon: '🔧', label: 'Build something', sub: 'Apps, tools, websites' },
  { id: 'automate', icon: '⚡', label: 'Automate work', sub: 'Save hours every week' },
  { id: 'analyse', icon: '📊', label: 'Analyse data', sub: 'PDFs, sheets, reports' },
  { id: 'explore', icon: '🔍', label: 'Just exploring', sub: 'Show me what\'s possible' },
]

const AUDIENCE = [
  { id: 'me', icon: '👤', label: 'Just me', sub: 'Personal use' },
  { id: 'team', icon: '👥', label: 'My team', sub: 'Small groups, work' },
  { id: 'company', icon: '🏢', label: 'My company', sub: 'Business / enterprise' },
  { id: 'customers', icon: '🛍️', label: 'My customers', sub: 'Building for end-users' },
  { id: 'students', icon: '🎓', label: 'Students', sub: 'Education / learning' },
  { id: 'public', icon: '🌍', label: 'Anyone / public', sub: 'Open to the world' },
]

const MODEL_RECS: Record<string, string[]> = {
  write:    ['claude-sonnet-4-6', 'gpt-4o', 'gemini-3-1-pro'],
  images:   ['stable-diffusion-3-5', 'gpt-5-4', 'imagen-3'],
  build:    ['claude-sonnet-4-6', 'devstral-2', 'deepseek-v3'],
  automate: ['claude-opus-4-6', 'gpt-5-4', 'gemini-3-1-pro'],
  analyse:  ['claude-opus-4-6', 'gemini-3-1-pro', 'command-r-plus'],
  explore:  ['claude-haiku-4-5', 'gpt-4o-mini', 'gemini-2-0-flash'],
}

const GUIDED_AI_MSG: Record<string, string> = {
  write: 'Great choice! 🎯 "Write content" — I can already think of some excellent models for that.\n\nNow, quick question:',
  images: 'Perfect! 🎨 "Create images" — I know exactly which models will blow you away.\n\nNow, quick question:',
  build: 'Awesome! 🔧 "Build something" — there are some incredible models for development tasks.\n\nNow, quick question:',
  automate: 'Smart move! ⚡ "Automate work" — the right model here can save you serious time.\n\nNow, quick question:',
  analyse: 'Great pick! 📊 "Analyse data" — long-context models are your best friend here.\n\nNow, quick question:',
  explore: 'Love it! 🔍 "Just exploring" — let\'s find you the perfect starting point.\n\nNow, quick question:',
}

type GuidedStep = 'welcome' | 'audience' | 'models' | 'chat'

interface AttachedFile { name: string; type: 'text' | 'image'; content: string; size: string }

// ─── Mic icon ─────────────────────────────────────────────────────────────────
function IconMic({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="9" y="2" width="6" height="11" rx="3" className={active ? 'fill-[#7C3AED] stroke-[#7C3AED]' : ''} />
      <path d="M5 10a7 7 0 0014 0" /><line x1="12" y1="19" x2="12" y2="22" /><line x1="9" y1="22" x2="15" y2="22" />
    </svg>
  )
}

// ─── Camera modal ─────────────────────────────────────────────────────────────
function CameraModal({ onCapture, onClose }: { onCapture: (dataUrl: string) => void; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(s => {
      streamRef.current = s
      if (videoRef.current) videoRef.current.srcObject = s
    }).catch(() => onClose())
    return () => { streamRef.current?.getTracks().forEach(t => t.stop()) }
  }, [onClose])
  const capture = () => {
    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current?.videoWidth ?? 640
    canvas.height = videoRef.current?.videoHeight ?? 480
    canvas.getContext('2d')?.drawImage(videoRef.current!, 0, 0)
    onCapture(canvas.toDataURL('image/jpeg'))
    streamRef.current?.getTracks().forEach(t => t.stop())
  }
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div className="bg-[#13131F] rounded-2xl p-4 shadow-xl" onClick={e => e.stopPropagation()}>
        <video ref={videoRef} autoPlay className="rounded-xl w-72 h-48 object-cover mb-3" />
        <div className="flex gap-2">
          <button onClick={capture} className="flex-1 py-2 bg-[#7C3AED] text-white rounded-xl text-sm font-semibold">📸 Capture</button>
          <button onClick={onClose} className="flex-1 py-2 bg-[#0A0A12] text-[#9898B8] rounded-xl text-sm">Cancel</button>
        </div>
      </div>
    </div>
  )
}

// ─── Message bubble ────────────────────────────────────────────────────────────
function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">N</div>
      )}
      <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
        isUser ? 'bg-[#7C3AED] text-white rounded-tr-sm' : 'bg-[#13131F] text-[#F0EFFF] rounded-tl-sm shadow-sm border border-[#1E1E35]'
      }`}>
        {message.content}
      </div>
      {isUser && (
        <div className="w-7 h-7 rounded-full bg-[#F0EFFF] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">U</div>
      )}
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex gap-3 justify-start">
      <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0">N</div>
      <div className="bg-[#13131F] border border-[#1E1E35] px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
        {[0, 1, 2].map(i => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ChatInterface() {
  const searchParams = useSearchParams()
  const featureId = searchParams.get('feature') ?? undefined
  const initialQ = searchParams.get('q') ?? ''

  // Guided state
  const [guidedStep, setGuidedStep] = useState<GuidedStep>('welcome')
  const [selectedTile, setSelectedTile] = useState<string>('')
  const [selectedAudience, setSelectedAudience] = useState<string>('')
  const [activeModelId, setActiveModelId] = useState<string>('claude-sonnet-4-6')

  // Chat state
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState(initialQ)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDemoMode, setIsDemoMode] = useState(false)

  // Toolbar state
  const [isRecording, setIsRecording] = useState(false)
  const [recError, setRecError] = useState('')
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([])
  const [showCamera, setShowCamera] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<SpeechRec | null>(null)

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading])

  useEffect(() => {
    if (featureId) { setGuidedStep('chat'); setActiveModelId('claude-sonnet-4-6') }
  }, [featureId])

  // ── Guided flow handlers ───────────────────────────────────────────────────
  const pickTile = (tile: typeof TILES[0]) => {
    setSelectedTile(tile.id)
    setGuidedStep('audience')
  }

  const pickAudience = (aud: typeof AUDIENCE[0]) => {
    setSelectedAudience(aud.id)
    setGuidedStep('models')
  }

  const proceedWithModel = (modelId: string) => {
    setActiveModelId(modelId)
    setGuidedStep('chat')
    const model = allModels.find(m => m.id === modelId)
    setMessages([{
      id: crypto.randomUUID(), role: 'assistant',
      content: `I'm ${model?.name ?? 'your AI assistant'} — ready to help you ${TILES.find(t => t.id === selectedTile)?.label.toLowerCase() ?? 'get started'}. What would you like to do?`,
      timestamp: new Date(),
    }])
  }

  // ── Voice / Mic ────────────────────────────────────────────────────────────
  const toggleMic = useCallback(() => {
    const w = window as unknown as Record<string, (new () => SpeechRec) | undefined>
    const SR = w['SpeechRecognition'] ?? w['webkitSpeechRecognition']
    if (!SR) { setRecError('Speech recognition not supported.'); setTimeout(() => setRecError(''), 3000); return }
    if (isRecording) { recognitionRef.current?.stop(); setIsRecording(false); return }
    const rec = new SR()
    rec.continuous = false; rec.interimResults = false; rec.lang = 'en-US'
    rec.onresult = (e) => {
      const transcript = Array.from(e.results).map((r: ArrayLike<{ transcript: string }>) => r[0].transcript).join('')
      setInput(prev => (prev ? prev + ' ' : '') + transcript)
    }
    rec.onerror = () => { setIsRecording(false) }
    rec.onend = () => { setIsRecording(false) }
    rec.start(); recognitionRef.current = rec; setIsRecording(true)
  }, [isRecording])

  // ── File import ────────────────────────────────────────────────────────────
  const handleFileImport = () => fileInputRef.current?.click()
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    const isText = file.type.startsWith('text/') || file.name.endsWith('.md') || file.name.endsWith('.json') || file.name.endsWith('.csv')
    if (isText) {
      const reader = new FileReader()
      reader.onload = (ev) => setAttachedFiles(prev => [...prev, { name: file.name, type: 'text', content: ev.target?.result as string, size: `${(file.size / 1024).toFixed(1)}KB` }])
      reader.readAsText(file)
    } else {
      const reader = new FileReader()
      reader.onload = (ev) => setAttachedFiles(prev => [...prev, { name: file.name, type: 'image', content: ev.target?.result as string, size: `${(file.size / 1024).toFixed(1)}KB` }])
      reader.readAsDataURL(file)
    }
    e.target.value = ''
  }

  // ── Clipboard paste ────────────────────────────────────────────────────────
  const handleClipboard = async () => {
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        if (item.types.includes('image/png') || item.types.includes('image/jpeg')) {
          const blob = await item.getType(item.types.find(t => t.startsWith('image/')) ?? 'image/png')
          const reader = new FileReader()
          reader.onload = (ev) => setAttachedFiles(prev => [...prev, { name: 'clipboard-image.png', type: 'image', content: ev.target?.result as string, size: `${(blob.size / 1024).toFixed(1)}KB` }])
          reader.readAsDataURL(blob)
          return
        }
      }
      const text = await navigator.clipboard.readText()
      if (text) setInput(prev => prev + text)
    } catch { setError('Clipboard access denied.'); setTimeout(() => setError(null), 3000) }
  }

  // ── Image upload ───────────────────────────────────────────────────────────
  const handleImageUpload = () => imageInputRef.current?.click()
  const onImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setAttachedFiles(prev => [...prev, { name: file.name, type: 'image', content: ev.target?.result as string, size: `${(file.size / 1024).toFixed(1)}KB` }])
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  // ── Camera capture ─────────────────────────────────────────────────────────
  const handleCameraCapture = (dataUrl: string) => {
    setAttachedFiles(prev => [...prev, { name: 'camera-shot.jpg', type: 'image', content: dataUrl, size: '~' }])
    setShowCamera(false)
  }

  // ── Send message ───────────────────────────────────────────────────────────
  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return
    setError(null)
    let fullContent = text.trim()
    if (attachedFiles.length > 0) {
      const textFiles = attachedFiles.filter(f => f.type === 'text')
      const imageFiles = attachedFiles.filter(f => f.type === 'image')
      if (textFiles.length > 0) fullContent += '\n\n' + textFiles.map(f => `--- Attached: ${f.name} ---\n${f.content}`).join('\n\n')
      if (imageFiles.length > 0) fullContent += '\n\n' + imageFiles.map(f => `[Image attached: ${f.name}]`).join('\n')
    }
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: fullContent, timestamp: new Date() }
    const updated = [...messages, userMsg]
    setMessages(updated); setInput(''); setAttachedFiles([]); setLoading(true)
    try {
      const activeFeature = featureId ? getFeatureById(featureId) : null
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updated.map(m => ({ role: m.role, content: m.content })), featureId: activeFeature?.id }),
      })
      const data = await res.json() as { content?: string; error?: string; demo?: boolean }
      if (!res.ok || data.error) { setError(data.error ?? 'Something went wrong.'); return }
      if (data.demo) setIsDemoMode(true)
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: data.content ?? '', timestamp: new Date() }])
    } catch { setError('Network error. Please check your connection.') }
    finally { setLoading(false) }
  }

  const activeModel = allModels.find(m => m.id === activeModelId)
  const recommendedModels = MODEL_RECS[selectedTile] ?? MODEL_RECS['explore']

  return (
    <div className="flex flex-col h-screen bg-[#0A0A12] overflow-hidden">
      <Header />
      {showCamera && <CameraModal onCapture={handleCameraCapture} onClose={() => setShowCamera(false)} />}

      {/* Hidden inputs */}
      <input ref={fileInputRef} type="file" className="hidden" accept=".txt,.md,.json,.csv,.pdf" onChange={onFileChange} />
      <input ref={imageInputRef} type="file" className="hidden" accept="image/*" onChange={onImageChange} />

      {/* 3-column layout below header */}
      <div className="flex flex-1 overflow-hidden mt-16">

      {/* ── Left Sidebar ─────────────────────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col w-60 border-r border-[#1E1E35] bg-[#0F0F1A] shrink-0">
        <div className="px-3 py-4 border-b border-[#1E1E35]">
          <p className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider px-3 mb-3">Navigation</p>
          <nav className="space-y-1">
            {[
              { icon: '💬', label: 'Chat Hub', active: true, href: '/chat' },
              { icon: '🛒', label: 'Marketplace', href: '/marketplace' },
              { icon: '🔬', label: 'Discover New', href: '/research' },
              { icon: '🤖', label: 'Agents', href: '/agents' },
            ].map(({ icon, label, active, href }) => (
              <Link key={label} href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${active ? 'bg-[#7C3AED]/20 text-[#7C3AED]' : 'text-[#9898B8] hover:bg-[#1A1A2E] hover:text-[#F0EFFF]'}`}>
                <span>{icon}</span>{label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="px-3 py-4 flex-1 overflow-y-auto">
          <p className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider px-3 mb-3">Models</p>
          <div className="space-y-1">
            {allModels.filter(m => m.category === 'text' || m.category === 'multimodal').slice(0, 14).map(m => (
              <button
                key={m.id}
                onClick={() => { setActiveModelId(m.id); if (guidedStep !== 'chat') setGuidedStep('chat') }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all text-left ${m.id === activeModelId ? 'bg-[#7C3AED]/20 text-[#7C3AED]' : 'text-[#9898B8] hover:bg-[#1A1A2E] hover:text-[#F0EFFF]'}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                <span className="truncate">{m.name}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* ── Main Chat Area ───────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#13131F] border-b border-[#1E1E35] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-sm font-bold">N</div>
            <div>
              <div className="text-sm font-semibold text-[#F0EFFF]">AI Assistant</div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-xs text-[#9898B8]">Live</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {isDemoMode && (
              <span className="text-xs bg-yellow-100 text-yellow-700 border border-yellow-200 px-2.5 py-1 rounded-full">
                ⚡ Demo mode
              </span>
            )}
            <button
              onClick={() => { setMessages([]); setGuidedStep('welcome'); setSelectedTile(''); setSelectedAudience(''); setIsDemoMode(false) }}
              className="text-xs text-[#9898B8] hover:text-[#7C3AED] transition-colors px-3 py-1.5 rounded-full hover:bg-[#0A0A12]"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Chat scroll area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5">

          {/* ── STEP: Welcome tiles ── */}
          {guidedStep === 'welcome' && (
            <div className="max-w-xl mx-auto">
              <div className="bg-[#13131F] rounded-2xl border border-[#1E1E35] shadow-sm p-6">
                <p className="text-xs font-semibold text-[#7C3AED] uppercase tracking-wider mb-4">
                  ✦ What would you like to do today?
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TILES.map(tile => (
                    <button
                      key={tile.id}
                      onClick={() => pickTile(tile)}
                      className="group flex flex-col items-center gap-2 p-4 rounded-xl border border-[#1E1E35] hover:border-[#7C3AED] hover:bg-[#1A1A2E] transition-all text-center"
                    >
                      <span className="text-3xl">{tile.icon}</span>
                      <span className="text-sm font-semibold text-[#F0EFFF] group-hover:text-[#7C3AED] transition-colors leading-tight">{tile.label}</span>
                      <span className="text-xs text-[#9898B8]">{tile.sub}</span>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#9898B8] text-center mt-4">
                  Or type anything below — there are no wrong answers ✨
                </p>
              </div>
            </div>
          )}

          {/* ── STEP: Audience selector ── */}
          {guidedStep === 'audience' && (
            <div className="max-w-xl mx-auto space-y-4">
              {/* AI message */}
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">N</div>
                <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 text-sm text-[#F0EFFF] leading-relaxed">
                  {GUIDED_AI_MSG[selectedTile] ?? 'Great choice! Now, quick question:'}
                </div>
              </div>
              {/* User selection echo */}
              <div className="flex justify-end gap-3">
                <div className="bg-[#7C3AED] text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-xs">
                  {TILES.find(t => t.id === selectedTile)?.icon} {TILES.find(t => t.id === selectedTile)?.label}
                </div>
                <div className="w-7 h-7 rounded-full bg-[#F0EFFF] flex items-center justify-center text-white text-xs font-bold shrink-0">U</div>
              </div>
              {/* Audience card */}
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">N</div>
                <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl rounded-tl-sm shadow-sm p-5 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-white bg-[#7C3AED] px-2.5 py-0.5 rounded-full">● WHO IT&apos;S FOR</span>
                  </div>
                  <h3 className="font-bold text-[#F0EFFF] mb-1 text-base">Who will be using this AI?</h3>
                  <p className="text-xs text-[#9898B8] mb-4">This helps match the right tool style.</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {AUDIENCE.map(aud => (
                      <button
                        key={aud.id}
                        onClick={() => pickAudience(aud)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-[#1E1E35] hover:border-[#7C3AED] hover:bg-[#1A1A2E] transition-all text-left group"
                      >
                        <span className="text-lg">{aud.icon}</span>
                        <div>
                          <div className="text-sm font-semibold text-[#F0EFFF] group-hover:text-[#7C3AED] transition-colors">{aud.label}</div>
                          <div className="text-xs text-[#9898B8]">{aud.sub}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP: Model recommendations ── */}
          {guidedStep === 'models' && (
            <div className="max-w-xl mx-auto space-y-4">
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">N</div>
                <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl rounded-tl-sm shadow-sm px-4 py-3 text-sm text-[#F0EFFF] leading-relaxed">
                  Great question! Here are the most relevant models based on what you said — tap any card to explore, or click &ldquo;Proceed&rdquo; to start the variation selector and agent wizard:
                </div>
              </div>
              {/* User audience echo */}
              <div className="flex justify-end gap-3">
                <div className="bg-[#7C3AED] text-white text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-xs">
                  {AUDIENCE.find(a => a.id === selectedAudience)?.icon} {AUDIENCE.find(a => a.id === selectedAudience)?.label}
                </div>
                <div className="w-7 h-7 rounded-full bg-[#F0EFFF] flex items-center justify-center text-white text-xs font-bold shrink-0">U</div>
              </div>
              {/* Model cards */}
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1">N</div>
                <div className="flex-1 space-y-2.5">
                  {recommendedModels.map(mid => {
                    const m = allModels.find(x => x.id === mid)
                    if (!m) return null
                    const stars = Math.round(m.rating)
                    return (
                      <div key={m.id} className="bg-[#13131F] border border-[#1E1E35] rounded-2xl shadow-sm p-4 hover:border-[#7C3AED]/40 transition-all">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-[#1A1A2E] border border-[#1E1E35] flex items-center justify-center text-xl shrink-0">
                            {m.category === 'text' ? '💬' : m.category === 'multimodal' ? '🌐' : m.category === 'code' ? '💻' : m.category === 'image' ? '🎨' : m.category === 'audio' ? '🎵' : '🎬'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-[#F0EFFF] text-sm">{m.name}</span>
                              {m.badge && <span className="text-xs px-2 py-0.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] font-medium">{m.badge}</span>}
                            </div>
                            <div className="text-xs text-[#9898B8]">by {m.provider}</div>
                          </div>
                        </div>
                        <p className="text-xs text-[#9898B8] leading-relaxed mb-3 line-clamp-2">{m.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs text-[#9898B8]">
                            <span className="text-yellow-500">{'★'.repeat(stars)}</span>
                            <span>{m.rating}</span>
                            <span>·</span>
                            <span>{m.pricing.input ?? (m.pricing.free ? 'Free' : m.pricing.note)}</span>
                          </div>
                          <div className="flex gap-2">
                            <Link href={`/marketplace/${m.id}`} className="text-xs px-3 py-1.5 rounded-full border border-[#1E1E35] text-[#9898B8] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all">
                              ⊕ Details
                            </Link>
                            <button
                              onClick={() => proceedWithModel(m.id)}
                              className="text-xs px-4 py-1.5 rounded-full bg-[#7C3AED] text-white font-semibold hover:bg-[#6D28D9] transition-all"
                            >
                              Proceed →
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  <p className="text-xs text-[#9898B8] text-center py-1">
                    NexusAI hint: {allModels.find(m => m.id === recommendedModels[0])?.name}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP: Regular chat ── */}
          {guidedStep === 'chat' && (
            <div className="max-w-2xl mx-auto space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#7C3AED] flex items-center justify-center text-white text-[#7C3AED]xl font-bold mx-auto mb-4">N</div>
                  <p className="text-[#F0EFFF] font-semibold mb-1">Ready to help</p>
                  <p className="text-sm text-[#9898B8]">
                    {activeModel ? `Chatting with ${activeModel.name}` : 'Type your first message below'}
                  </p>
                </div>
              )}
              {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
              {loading && <TypingIndicator />}
              {error && (
                <div className="flex justify-center">
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2.5 rounded-xl text-sm">{error}</div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}

          {guidedStep !== 'chat' && <div ref={messagesEndRef} />}
        </div>

        {/* ── Input bar ─────────────────────────────────────────────────── */}
        <div className="bg-[#13131F] border-t border-[#1E1E35] px-4 py-3 shrink-0">
          {/* Attachment previews */}
          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {attachedFiles.map((f, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-[#0A0A12] border border-[#1E1E35] rounded-full px-3 py-1 text-xs text-[#9898B8]">
                  {f.type === 'image' ? <Image src={f.content} alt="" width={16} height={16} className="rounded object-cover" unoptimized /> : <span>📄</span>}
                  <span className="max-w-30 truncate">{f.name}</span>
                  <button onClick={() => setAttachedFiles(prev => prev.filter((_, j) => j !== i))} className="text-[#9898B8] hover:text-red-500">×</button>
                </div>
              ))}
            </div>
          )}

          {recError && <p className="text-xs text-red-500 mb-2">{recError}</p>}

          <div className="flex items-center gap-2 bg-[#0A0A12] rounded-2xl px-4 py-2.5 border border-[#1E1E35] focus-within:border-[#7C3AED] transition-colors">
            {/* Toolbar icons */}
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={toggleMic} title="Voice input" className={`p-1.5 rounded-lg transition-colors ${isRecording ? 'text-[#7C3AED] bg-[#7C3AED]/10' : 'text-[#9898B8] hover:text-[#7C3AED]'}`}>
                <IconMic active={isRecording} />
              </button>
              <button onClick={handleFileImport} title="Import file" className="p-1.5 rounded-lg text-[#9898B8] hover:text-[#7C3AED] transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M12 3v12m0 0l-4-4m4 4l4-4" /><path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" /></svg>
              </button>
              <button onClick={() => setShowCamera(true)} title="Camera" className="p-1.5 rounded-lg text-[#9898B8] hover:text-[#7C3AED] transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.888L15 14" /><rect x="3" y="8" width="12" height="10" rx="2" /></svg>
              </button>
              <button onClick={handleClipboard} title="Paste clipboard" className="p-1.5 rounded-lg text-[#9898B8] hover:text-[#7C3AED] transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="2" y="4" width="20" height="14" rx="2" /><path d="M8 20h8M12 18v2" /></svg>
              </button>
              <button onClick={handleImageUpload} title="Upload image" className="p-1.5 rounded-lg text-[#9898B8] hover:text-[#7C3AED] transition-colors">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
              </button>
              <div className="w-px h-5 bg-[#1E1E35] mx-1" />
            </div>

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (guidedStep !== 'chat') setGuidedStep('chat'); sendMessage(input) } }}
              placeholder={isRecording ? 'Listening…' : 'Click here and type anything — or just say it'}
              className="flex-1 bg-transparent text-sm text-[#F0EFFF] placeholder-[#9898B8] outline-none"
            />

            <button
              onClick={() => { if (guidedStep !== 'chat') setGuidedStep('chat'); sendMessage(input) }}
              disabled={!input.trim() && attachedFiles.length === 0}
              className="shrink-0 px-4 py-2 bg-[#7C3AED] disabled:opacity-40 hover:bg-[#6D28D9] text-white text-sm font-semibold rounded-full transition-all"
            >
              Let&apos;s go
            </button>
          </div>
        </div>
      </main>

      {/* ── Right panel: floating pills + model stats ────────────────────── */}
      <aside className="hidden xl:flex flex-col w-64 border-l border-[#1E1E35] bg-[#13131F] shrink-0">
        {/* Active model */}
        <div className="p-4 border-b border-[#1E1E35]">
          <p className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">Active Model</p>
          {activeModel ? (
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#1A1A2E] border border-[#1E1E35] flex items-center justify-center text-lg">
                  {activeModel.category === 'text' ? '💬' : activeModel.category === 'multimodal' ? '🌐' : '💻'}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#F0EFFF] leading-tight">{activeModel.name}</div>
                  <div className="text-xs text-[#9898B8]">{activeModel.provider}</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Live
              </span>
            </div>
          ) : (
            <p className="text-sm text-[#9898B8]">No model selected</p>
          )}
        </div>

        {/* Stats */}
        {activeModel && (
          <div className="p-4 border-b border-[#1E1E35] space-y-3">
            {[
              { label: 'Context', value: activeModel.contextWindow ?? '—' },
              { label: 'Input price', value: activeModel.pricing.input ?? (activeModel.pricing.free ? 'Free' : '—') },
              { label: 'Rating', value: `${activeModel.rating} ⭐ (${activeModel.reviews.toLocaleString()})` },
              { label: 'Speed', value: activeModel.speed ?? '—' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-xs">
                <span className="text-[#9898B8]">{label}</span>
                <span className="text-[#F0EFFF] font-medium">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Contextual quick-action pills */}
        <div className="p-4 space-y-2">
          <p className="text-xs font-semibold text-[#9898B8] uppercase tracking-wider mb-3">Quick Actions</p>
          {[
            { icon: '🛒', label: 'Browse Marketplace', href: '/marketplace' },
            { icon: '🤖', label: 'Build an Agent', href: '/agents' },
            { icon: '📖', label: 'How to Use Guide', href: `/marketplace/${activeModelId}` },
            { icon: '✨', label: 'Prompt Engineering', href: `/marketplace/${activeModelId}` },
          ].map(({ icon, label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl border border-[#1E1E35] text-xs text-[#9898B8] hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-[#1A1A2E] transition-all"
            >
              <span>{icon}</span>{label}
            </Link>
          ))}
        </div>

        {/* Guided step pills (when in guided flow) */}
        {(guidedStep === 'audience' || guidedStep === 'models') && selectedTile && (
          <div className="px-4 pb-4">
            <div className="bg-[#7C3AED] text-white text-xs px-3 py-2 rounded-full text-center font-medium">
              {TILES.find(t => t.id === selectedTile)?.icon} {TILES.find(t => t.id === selectedTile)?.label}
            </div>
          </div>
        )}
        {guidedStep === 'models' && selectedAudience && (
          <div className="px-4 pb-2">
            <div className="bg-[#7C3AED] text-white text-xs px-3 py-2 rounded-full text-center font-medium">
              {AUDIENCE.find(a => a.id === selectedAudience)?.icon} {AUDIENCE.find(a => a.id === selectedAudience)?.label}
            </div>
          </div>
        )}
      </aside>
      </div>{/* end 3-col */}
    </div>
  )
}
