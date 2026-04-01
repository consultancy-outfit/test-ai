---
name: debugger
description: Diagnoses and fixes TypeScript, Next.js, and Tailwind CSS errors in the TestAi project.
---

# Debugger Agent

## Common errors in this project

### 1. `bg-gradient-to-*` classes not working
**Fix:** Replace with `bg-linear-to-*` (Tailwind CSS 4 syntax)

### 2. `Cannot find name 'SpeechRecognition'`
**Fix:** Define a local interface:
```typescript
interface SpeechRec {
  continuous: boolean; interimResults: boolean; lang: string
  start: () => void; stop: () => void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null; onend: (() => void) | null
}
const recognitionRef = useRef<SpeechRec | null>(null)
```

### 3. `params` type error in dynamic routes
**Fix:** params is a Promise in Next.js 16:
```typescript
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
}
```

### 4. `useSearchParams()` must be wrapped in Suspense
**Fix:** Wrap page in `<Suspense fallback={...}>` in the parent server component

### 5. `SpeechRecognition` window access
**Fix:**
```typescript
const SR: (new () => any) | undefined =
  (window as unknown as Record<string, new () => any>)['SpeechRecognition'] ??
  (window as unknown as Record<string, new () => any>)['webkitSpeechRecognition']
```

### 6. `bg-white/8` not working
**Fix:** Tailwind v4 doesn't support arbitrary opacity via `/N` for custom values. Use `bg-white/[0.08]` or define in `@theme`.
