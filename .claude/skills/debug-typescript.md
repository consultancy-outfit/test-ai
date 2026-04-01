# Skill: Debug TypeScript

Run and fix TypeScript errors in TestAi.

## Usage
`/debug-typescript`

## What it does
1. Runs `npx tsc --noEmit` to get all errors
2. Applies known fixes from `.claude/agents/debugger.md`
3. Reports remaining errors

## Quick fixes reference
- `bg-gradient-to-*` → `bg-linear-to-*`
- `SpeechRecognition` type → use local `SpeechRec` interface
- `params` must be awaited in Next.js 16
- `useSearchParams` needs Suspense boundary
