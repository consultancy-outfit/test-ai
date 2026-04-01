---
name: TestAi Project Context
description: Core project facts — stack, structure, conventions, and current state
type: project
---

# TestAi Project Context

TestAi is a full-stack AI model marketplace inspired by TestAi-db.netlify.app.

## Stack
- Next.js 16.2.2 (App Router), React 19.2.4, TypeScript, Tailwind CSS 4
- Anthropic API (claude-haiku-4-5-20251001)
- No database — data served from in-memory arrays in lib/

## Pages
- `/` — Landing page with pill search bar, 14 feature tools, model cards
- `/chat` — Full chat interface with sidebar of 14 tools + 6-button toolbar
- `/marketplace` — Filterable model grid by lab/category
- `/research` — AI research articles feed
- `/agents` — Agent builder with step-by-step guides

## Key Design Decisions
- Dark theme: #0A0A12 bg, #7C3AED violet accent, #06B6D4 cyan
- Input bar is pill-shaped with 6 icons (mic, import, camera, clipboard, attach, image) + divider + "Let's go" button
- No authentication implemented (optional feature)
- Tailwind CSS 4: gradients are `bg-linear-to-*` not `bg-gradient-to-*`

## Why: No DB
Data lives in `lib/models-db.ts` and `lib/research-db.ts` as static arrays. This keeps deployment simple (Netlify/Vercel static) without needing a database service.

## How to apply
When asked to "add a model", edit `lib/models-db.ts`. When asked to "add an article", edit `lib/research-db.ts`.
