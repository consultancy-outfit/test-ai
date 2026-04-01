# Skill: Add Page

Create a new Next.js App Router page for TestAi.

## Usage
`/add-page [route]`

Example: `/add-page pricing`

## What it does
1. Creates `app/[route]/page.tsx` as a Server Component
2. Wraps client parts in `<Suspense>`
3. Exports `metadata` for SEO
4. Uses the dark theme color palette

## Template
```tsx
import type { Metadata } from 'next'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'Page Title — TestAi',
  description: 'Page description',
}

export default function PageName() {
  return (
    <div className="min-h-screen bg-[#0A0A12]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* content */}
      </main>
    </div>
  )
}
```
