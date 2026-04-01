@AGENTS.md

# TestAi Project — Claude Configuration

## Project Overview
TestAi is a full-stack AI model marketplace and chat platform built with:
- **Next.js 16.2.2** (App Router) — params/searchParams are Promises, must be awaited
- **React 19.2.4** with TypeScript
- **Tailwind CSS 4** — use `bg-linear-to-*` not `bg-gradient-to-*`, use `@theme inline` in CSS
- **Anthropic API** (claude-haiku-4-5-20251001) for AI responses

## Architecture
```
app/
  page.tsx              Landing page
  layout.tsx            Root layout (Syne + Instrument Sans fonts)
  globals.css           Dark theme (#0A0A12 bg, #7C3AED accent)
  chat/page.tsx         Chat page (Suspense wrapper)
  marketplace/page.tsx  Model marketplace with filters
  research/page.tsx     Research feed
  agents/page.tsx       Agent builder
  api/
    chat/route.ts       Chat API → Anthropic
    models/route.ts     Model listing
    models/[id]/route.ts  Model detail
    marketplace/route.ts  Filtered marketplace
    research/route.ts   Research articles
    agents/route.ts     Agent templates

components/
  Header.tsx            Sticky nav with language selector
  chat/ChatInterface.tsx  Full chat UI with 6-tool pill input bar
  landing/
    HeroSection.tsx     Pill search bar + 6 icons + Let's go
    FeatureGrid.tsx     14 AI tools grid
    ModelCard.tsx       Model card component
  marketplace/
    MarketplaceGrid.tsx  Filterable model grid
  research/
    ResearchFeed.tsx    Articles feed
  agents/
    AgentBuilder.tsx    Step-by-step agent creation

lib/
  data.ts               Features + models data
  models-db.ts          Full model database (50+ models)
  research-db.ts        Research articles data

types/index.ts          All TypeScript interfaces
```

## Key Rules
- Never use `bg-gradient-to-*` — use `bg-linear-to-*` (Tailwind CSS 4)
- Pages are Server Components by default; add `'use client'` only when needed
- API routes use standard `Request`/`Response` Web APIs
- `params` in dynamic routes must be awaited: `const { id } = await params`
- All API keys in `.env.local`, never in source code
- Use `@/` path alias for imports

## Environment Variables
```
ANTHROPIC_API_KEY=     # Required for chat
```

## Running
```bash
npm run dev    # http://localhost:3000
npm run build  # Production build
npm run lint   # ESLint
```
