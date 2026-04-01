# Skill: Add API Route

Create a new backend API route for TestAi.

## Usage
`/add-api-route [resource] [methods]`

Example: `/add-api-route ratings GET,POST`

## What it does
Creates `app/api/[resource]/route.ts` with the specified HTTP methods using the project's standard pattern (try/catch, Response.json, NextRequest types).

## Template generated
See `.claude/agents/api-builder.md` for the full template.
