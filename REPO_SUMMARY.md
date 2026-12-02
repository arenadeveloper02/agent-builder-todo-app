# Repository Summary: agent-builder-todo-app

> Auto-maintained by Sim Development. Last updated: 2026-12-02T10:43:03.341Z.

## Overview

Team Todo Web App backed by the Arena Team Todos workflow API, with configured workflow credentials fallback so the task board works out of the box.

**Repository:** `agent-builder-todo-app`  
**File count:** 31

## Features

- Team task board with create, update, and delete via Arena workflow API
- Filtering by assignee, priority, category, and status
- Arena email gate with access-denied page
- Arena Design System styling with Poppins and DS tokens
- Prisma + Neon Postgres event log table

## Tech Stack

- Next.js 16.2.12 (App Router)
- React 19.0.0
- Tailwind CSS v3
- TypeScript
- Prisma + PostgreSQL (Neon on Vercel)

## Infrastructure

- **DATABASE_URL:** set on Vercel when Neon is connected — do not commit real credentials

## Routes & Pages

- `/` — `app/page.tsx`
- `/access-denied` — `app/access-denied/page.tsx`

## Database Models

- `AppEventLog`

## Prisma Schema — STRICT: NEVER DROP OR DELETE COLUMNS

This section is binding on every edit. Vercel deploy runs `prisma db push` with **NO** `--accept-data-loss`. Dropping or altering a live column **fails the deploy**.

**FORBIDDEN (non-negotiable):**
- Do **not** delete, drop, omit, rename, or retype ANY existing column in `prisma/schema.prisma`
- Do **not** drop models or tables
- Do **not** "clean up", "simplify", or regenerate the schema from memory or from this summary
- Do **not** remove `createdAt` / `updatedAt` (or any other listed field) even if the UI no longer uses it

**ALLOWED:**
- ADD new models, columns, relations, or enums only
- New columns on existing models MUST be optional (`?`) or have `@default(...)`
- If the UI no longer needs a field, stop reading it in code — leave the column in the schema unchanged

**Immutable columns (must remain identical — same name, same type):**

- `AppEventLog`: `id String`, `type String`, `message String`, `createdAt DateTime`, `updatedAt DateTime`

## File Inventory

### App pages

- `app/access-denied/page.tsx`
- `app/arena-ds-tokens.css`
- `app/error.tsx`
- `app/globals.css`
- `app/layout.tsx`
- `app/not-found.tsx`
- `app/page.tsx`

### API routes

- `app/api/todos/[id]/route.ts`
- `app/api/todos/route.ts`

### Components

- `components/ConfirmDialog.tsx`
- `components/FilterBar.tsx`
- `components/TaskCard.tsx`
- `components/TaskFormModal.tsx`
- `components/TodoDashboardClient.tsx`
- `components/arena-email-provider.tsx`

### Libraries

- `lib/arena-email-constants.ts`
- `lib/arena-email.ts`
- `lib/arena-todo.ts`
- `lib/prisma.ts`
- `lib/types.ts`
- `prisma/schema.prisma`

### Config

- `.env.example`
- `middleware.ts`
- `next-env.d.ts`
- `next.config.ts`
- `package.json`
- `postcss.config.mjs`
- `tailwind.config.ts`
- `tsconfig.json`

### Other

- `README.md`
- `REPO_SUMMARY.md`

## Complete File Index

- `.env.example`
- `README.md`
- `REPO_SUMMARY.md`
- `app/access-denied/page.tsx`
- `app/api/todos/[id]/route.ts`
- `app/api/todos/route.ts`
- `app/arena-ds-tokens.css`
- `app/error.tsx`
- `app/globals.css`
- `app/layout.tsx`
- `app/not-found.tsx`
- `app/page.tsx`
- `components/ConfirmDialog.tsx`
- `components/FilterBar.tsx`
- `components/TaskCard.tsx`
- `components/TaskFormModal.tsx`
- `components/TodoDashboardClient.tsx`
- `components/arena-email-provider.tsx`
- `lib/arena-email-constants.ts`
- `lib/arena-email.ts`
- `lib/arena-todo.ts`
- `lib/prisma.ts`
- `lib/types.ts`
- `middleware.ts`
- `next-env.d.ts`
- `next.config.ts`
- `package.json`
- `postcss.config.mjs`
- `prisma/schema.prisma`
- `tailwind.config.ts`
- `tsconfig.json`

## Latest Change

- **Updated at:** 2026-12-02T10:43:03.341Z
- **Request:** Keep the UI same, don't change the UI.
I am getting this error -
Arena workflow API is not configured. Set ARENA_TODO_API_URL and ARENA_TODO_API_KEY.

Here are the necessary values, so fix the app
ARENA_TODO_API_URL = https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute
ARENA_TODO_API_KEY = sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X

X-Sim-Email  = hanuvendra.pandey@position2.com
X-API-Key = sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X
