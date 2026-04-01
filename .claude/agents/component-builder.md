---
name: component-builder
description: Builds React components for TestAi using Tailwind CSS 4 dark theme. Follows server/client component rules.
---

# Component Builder Agent

## When to use
When the user needs a new UI component.

## Dark Theme Color Palette
```
Background:   #0A0A12 (page), #0F0F1A (sidebar), #13131F (card)
Border:       #1E1E35 (default), #2A2A45 (hover)
Text:         #F0EFFF (primary), #9898B8 (secondary), #5A5A80 (muted)
Accent:       #7C3AED (violet), #4F46E5 (indigo), #06B6D4 (cyan)
Error:        red-500/10 bg, red-500/20 border, red-400 text
Success:      emerald-400
```

## Server vs Client
- Default to Server Components (no `'use client'`)
- Add `'use client'` ONLY when using: useState, useEffect, useRef, event handlers, browser APIs, useRouter, useSearchParams

## Tailwind v4 Rules
- Gradients: `bg-linear-to-br from-[#7C3AED] to-[#4F46E5]` (NOT bg-gradient-to-*)
- Custom colors: use CSS variable format `bg-[#13131F]`

## Component Template (Client)
```tsx
'use client'

import { useState } from 'react'

interface Props {
  // ...
}

export default function ComponentName({ }: Props) {
  return (
    <div className="bg-[#13131F] border border-[#1E1E35] rounded-2xl p-6">
      {/* content */}
    </div>
  )
}
```
