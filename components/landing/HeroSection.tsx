'use client'

import { useState, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import FeatureGrid from './FeatureGrid'

const suggestions = [
  'Write a blog post about AI trends in 2025',
  'Generate a product landing page in React',
  'Create a mind map for machine learning',
  'Analyze this dataset and find insights',
  'Translate my content to Spanish',
  'Build a quiz about world capitals',
]

const stats = [
  { value: '50+', label: 'AI Models' },
  { value: '2M+', label: 'Creations' },
  { value: '150+', label: 'Countries' },
  { value: '99.9%', label: 'Uptime' },
]

// ── Icons ──────────────────────────────────────────────────────────────────────
function IconMic({ active }: { active?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="9" y="2" width="6" height="11" rx="3" className={active ? 'fill-red-500 stroke-red-400' : ''} />
      <path d="M5 10a7 7 0 0014 0" /><line x1="12" y1="19" x2="12" y2="22" /><line x1="9" y1="22" x2="15" y2="22" />
    </svg>
  )
}
function IconImport() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M12 3v12m0 0l-4-4m4 4l4-4" /><path d="M3 17v2a2 2 0 002 2h14a2 2 0 002-2v-2" />
    </svg>
  )
}
function IconCamera() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.888L15 14" /><rect x="3" y="8" width="12" height="10" rx="2" />
    </svg>
  )
}
function IconScreen() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="4" width="20" height="14" rx="2" /><path d="M8 20h8M12 18v2" />
    </svg>
  )
}
function IconClip() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66L9.64 16.2a2 2 0 01-2.83-2.83l8.49-8.48" />
    </svg>
  )
}
function IconImage() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
    </svg>
  )
}

// ── Camera Modal ───────────────────────────────────────────────────────────────
function CameraModal({ onCapture, onClose }: { onCapture: (dataUrl: string) => void; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [captured, setCaptured] = useState<string | null>(null)
  const [camError, setCamError] = useState('')

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const startCam = useCallback(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((s) => { setStream(s); if (videoRef.current) videoRef.current.srcObject = s })
      .catch(() => setCamError('Camera access denied.'))
  }, [])

  useState(() => { startCam() })

  const snap = () => {
    const v = videoRef.current; const c = canvasRef.current
    if (!v || !c) return
    c.width = v.videoWidth; c.height = v.videoHeight
    c.getContext('2d')?.drawImage(v, 0, 0)
    setCaptured(c.toDataURL('image/jpeg', 0.85))
    stream?.getTracks().forEach(t => t.stop())
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-5 w-full max-w-md shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-[#F0EFFF]">Camera Capture</h3>
          <button onClick={onClose} className="text-[#5A5A80] hover:text-[#F0EFFF] p-1 rounded-lg hover:bg-white/5 text-sm">✕</button>
        </div>
        {camError ? <p className="text-red-400 text-sm text-center py-8">{camError}</p>
          : captured ? (
            <div className="space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={captured} alt="Captured" className="w-full rounded-xl" />
              <div className="flex gap-2">
                <button onClick={() => { setCaptured(null); startCam() }} className="flex-1 py-2.5 text-sm font-semibold text-[#9898B8] border border-[#1E1E35] rounded-xl hover:bg-white/5">Retake</button>
                <button onClick={() => { onCapture(captured); onClose() }} className="flex-1 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-[#7C3AED] to-[#4F46E5] rounded-xl hover:opacity-90">Use Photo</button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <video ref={videoRef} autoPlay playsInline className="w-full rounded-xl bg-black" />
              <button onClick={snap} className="w-full py-2.5 text-sm font-semibold text-white bg-linear-to-r from-[#7C3AED] to-[#4F46E5] rounded-xl hover:opacity-90">📸 Take Photo</button>
            </div>
          )}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  )
}

// ── Main Hero ──────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [tooltip, setTooltip] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [recError, setRecError] = useState('')
  const [showCamera, setShowCamera] = useState(false)
  const [attachedFiles, setAttachedFiles] = useState<{ name: string; type: 'image' | 'text'; preview?: string }[]>([])

  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const attachInputRef = useRef<HTMLInputElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null)

  const handleSubmit = (text?: string) => {
    const q = text || query
    if (!q.trim() && attachedFiles.length === 0) return
    router.push(`/chat?q=${encodeURIComponent(q)}`)
  }

  // 1. Mic
  const toggleMic = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR: (new () => any) | undefined =
      (window as unknown as Record<string, new () => any>)['SpeechRecognition'] ??
      (window as unknown as Record<string, new () => any>)['webkitSpeechRecognition']
    if (!SR) { setRecError('Not supported in this browser'); setTimeout(() => setRecError(''), 3000); return }
    if (isRecording) { recognitionRef.current?.stop(); setIsRecording(false); return }
    const rec = new SR()
    rec.continuous = true; rec.interimResults = true; rec.lang = 'en-US'
    recognitionRef.current = rec
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => setQuery(Array.from(e.results).map((r: any) => r[0].transcript).join(''))
    rec.onerror = () => { setIsRecording(false); setRecError('Mic error'); setTimeout(() => setRecError(''), 3000) }
    rec.onend = () => setIsRecording(false)
    rec.start(); setIsRecording(true); setRecError('')
  }, [isRecording])

  // 2. Import file
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      setQuery(prev => prev ? `${prev}\n\n--- ${file.name} ---\n${text.slice(0, 2000)}` : text.slice(0, 2000))
    }
    reader.readAsText(file); e.target.value = ''
  }

  // 3. Camera
  const handleCameraCapture = (dataUrl: string) => {
    setAttachedFiles(prev => [...prev, { name: 'camera-photo.jpg', type: 'image', preview: dataUrl }])
  }

  // 4. Clipboard
  const handleClipboard = async () => {
    try {
      const items = await navigator.clipboard.read().catch(() => null)
      if (items) {
        for (const item of items) {
          const imgType = item.types.find(t => t.startsWith('image/'))
          if (imgType) {
            const blob = await item.getType(imgType)
            const reader = new FileReader()
            reader.onload = (e) => setAttachedFiles(prev => [...prev, { name: 'pasted-image.png', type: 'image', preview: e.target?.result as string }])
            reader.readAsDataURL(blob); return
          }
        }
      }
      const text = await navigator.clipboard.readText()
      if (text.trim()) setQuery(prev => prev ? `${prev}\n${text}` : text)
    } catch {
      setRecError('Clipboard access denied'); setTimeout(() => setRecError(''), 3000)
    }
  }

  // 5 & 6. Attach / image upload
  const handleAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (ev) => setAttachedFiles(prev => [...prev, { name: file.name, type: 'image', preview: ev.target?.result as string }])
      reader.readAsDataURL(file)
    } else {
      setAttachedFiles(prev => [...prev, { name: file.name, type: 'text' }])
    }
    e.target.value = ''
  }

  const toolbarButtons = [
    { id: 'mic',       icon: <IconMic active={isRecording} />, label: 'Voice input',         onClick: toggleMic,                          active: isRecording },
    { id: 'import',    icon: <IconImport />,                   label: 'Import file',          onClick: () => fileInputRef.current?.click() },
    { id: 'camera',    icon: <IconCamera />,                   label: 'Take photo',           onClick: () => setShowCamera(true) },
    { id: 'clipboard', icon: <IconScreen />,                   label: 'Paste from clipboard', onClick: handleClipboard },
    { id: 'attach',    icon: <IconClip />,                     label: 'Attach file',          onClick: () => attachInputRef.current?.click() },
    { id: 'image',     icon: <IconImage />,                    label: 'Upload image',         onClick: () => attachInputRef.current?.click() },
  ]

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 mesh-bg overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-56 h-56 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 mb-6">
          <span className="w-1.5 h-1.5 bg-[#7C3AED] rounded-full animate-pulse" />
          <span className="text-sm font-medium text-violet-300">50+ AI Models Now Available</span>
        </div>

        {/* Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6">
          <span className="text-[#F0EFFF]">The AI Platform</span>
          <br />
          <span className="gradient-text">Built for Everyone</span>
        </h1>

        <p className="text-lg sm:text-xl text-[#9898B8] mb-10 max-w-2xl mx-auto leading-relaxed">
          Create images, write content, generate code, analyze data — all from one
          intelligent platform powered by the world&apos;s best AI models.
        </p>

        {/* ── Pill input bar ─────────────────────────────────────────────────── */}
        <div className="relative max-w-2xl mx-auto">

          {/* Attachment previews above bar */}
          {attachedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3 justify-center">
              {attachedFiles.map((f, i) => (
                <div key={i} className="flex items-center gap-2 bg-[#13131F] border border-[#1E1E35] rounded-2xl px-3 py-1.5 group">
                  {f.preview
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={f.preview} alt={f.name} className="w-6 h-6 rounded object-cover" />
                    : <div className="w-6 h-6 rounded bg-violet-500/20 flex items-center justify-center text-violet-400 text-xs">📄</div>
                  }
                  <span className="text-xs text-[#9898B8] max-w-24 truncate">{f.name}</span>
                  <button onClick={() => setAttachedFiles(p => p.filter((_, j) => j !== i))} className="text-[#5A5A80] hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs">✕</button>
                </div>
              ))}
            </div>
          )}

          {/* Recording / error notice */}
          {(isRecording || recError) && (
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isRecording ? 'bg-red-500' : 'bg-orange-400'}`} />
              <p className="text-xs text-red-400">{isRecording ? 'Recording… click mic to stop' : recError}</p>
            </div>
          )}

          {/* Pill bar */}
          <div className={`relative flex items-center gap-1 bg-[#13131F] border rounded-full px-2 py-2 transition-all duration-200 ${
            isRecording
              ? 'border-red-500/40 shadow-lg shadow-red-500/10'
              : 'border-[#1E1E35] focus-within:border-violet-500/50 focus-within:shadow-xl focus-within:shadow-violet-500/15'
          }`}>

            {/* Text input */}
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder={isRecording ? 'Listening…' : 'Click here and type anything — or just say it'}
              className="flex-1 min-w-0 bg-transparent text-sm text-[#F0EFFF] placeholder-[#5A5A80] outline-none px-3 py-1.5"
            />

            {/* 6 icon buttons */}
            <div className="flex items-center gap-0.5 shrink-0">
              {toolbarButtons.map((btn) => (
                <div key={btn.id} className="relative">
                  <button
                    type="button"
                    onClick={btn.onClick}
                    onMouseEnter={() => setTooltip(btn.label)}
                    onMouseLeave={() => setTooltip('')}
                    aria-label={btn.label}
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                      btn.active ? 'text-red-400 bg-red-500/10' : 'text-[#5A5A80] hover:text-[#9898B8] hover:bg-white/5'
                    }`}
                  >
                    {btn.icon}
                  </button>
                  {tooltip === btn.label && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-[#1A1A2E] border border-[#2A2A45] text-[#F0EFFF] text-xs rounded-lg whitespace-nowrap pointer-events-none z-50 shadow-xl">
                      {btn.label}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#2A2A45]" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px h-6 bg-[#2A2A45] mx-1 shrink-0" />

            {/* Let's go button */}
            <button
              onClick={() => handleSubmit()}
              className="flex items-center gap-2 bg-linear-to-r from-[#7C3AED] to-[#4F46E5] hover:opacity-90 text-white pl-3 pr-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-violet-500/25 shrink-0 transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
              Let&apos;s go
            </button>
          </div>

          {/* Suggestions dropdown */}
          {showSuggestions && query === '' && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#13131F] border border-[#1E1E35] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden z-50">
              <p className="text-xs text-[#5A5A80] font-semibold uppercase tracking-widest px-4 pt-3 pb-1">Try these</p>
              {suggestions.map((s) => (
                <button
                  key={s}
                  onMouseDown={() => handleSubmit(s)}
                  className="w-full text-left px-4 py-2.5 text-sm text-[#9898B8] hover:text-[#F0EFFF] hover:bg-white/5 flex items-center gap-2.5 transition-colors"
                >
                  <span className="text-violet-500 text-xs">→</span>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
        
<FeatureGrid />
        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-10">
          {stats.map(({ value, label }, i) => (
            <div key={label} className="text-center relative">
              {i > 0 && <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-px h-8 bg-[#1E1E35]" />}
              <div className="font-heading text-3xl font-extrabold gradient-text">{value}</div>
              <div className="text-sm text-[#5A5A80] mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden file inputs */}
      <input ref={fileInputRef} type="file" accept=".txt,.md,.js,.ts,.py,.json,.csv" className="hidden" onChange={handleImport} />
      <input ref={attachInputRef} type="file" accept="image/*,.txt,.md,.json,.csv,.pdf" className="hidden" onChange={handleAttach} />

      {/* Camera modal */}
      {showCamera && <CameraModal onCapture={handleCameraCapture} onClose={() => setShowCamera(false)} />}
    </section>
  )
}
