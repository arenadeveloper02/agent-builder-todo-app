# Team Todo Web App

Arena-embedded team todo board built with Next.js 16 (App Router). All task CRUD is backed by the Arena "Team Todos" workflow API — the browser only talks to this app's `/api/todos` route handlers, which call the Arena workflow execute endpoint server-side with secret env vars. The workflow API key is never exposed to the client.

## Features

- Create / list / update / delete tasks via the Arena workflow API
- Filter by assignee, priority, category, and status (plus a one-click "My tasks" filter using the Arena emailId)
- Sort by due date or priority
- Overdue flag (label + color) when `dueDate < today` and status is not Done
- Add/edit task modal with inline validation (title required, max 200 chars)
- Open / In Progress / Done status toggle and delete with confirmation
- Loading, empty, and error states with retry; responsive and keyboard accessible
- Arena iframe emailId gate (`?emailId=...` or `arena_email_id` cookie) with a polished access-denied page

## Tech stack

- Next.js 16.2.12 (App Router) + React 19, TypeScript (strict)
- Tailwind CSS v3 with Arena DS tokens (`app/arena-ds-tokens.css`), Poppins via `next/font/google`
- Prisma + Neon Postgres (helper `AppEventLog` table only — todos live in the Arena table)

## Environment variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection string (injected by Vercel when the database is connected) |
| `ARENA_TODO_API_URL` | Arena workflow execute endpoint, e.g. `https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute` |
| `ARENA_TODO_API_KEY` | Arena workflow API key (sent as `X-API-Key`) — server-only, never `NEXT_PUBLIC_*` |
| `ARENA_TODO_API_EMAIL` | Optional: value for the `X-Sim-Email` header |

## Local setup

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL, ARENA_TODO_API_URL, ARENA_TODO_API_KEY
npm run dev
```

Open `http://localhost:3000/?emailId=you@company.com` (the emailId gate rewrites to `/access-denied` without it).

## Deploy (Vercel)

1. Connect the GitHub repo and the Neon database (injects `DATABASE_URL`).
2. Add `ARENA_TODO_API_URL`, `ARENA_TODO_API_KEY`, and optionally `ARENA_TODO_API_EMAIL` as server env vars.
3. Deploy — the build runs `prisma generate && prisma db push && next build`.

## Test checklist (against the live API)

1. **Create**: open with `?emailId=...`, click "+ New task", submit a valid task → appears in the list.
2. **List**: apply assignee / priority / category / status filters → list refetches with the workflow filters.
3. **Update**: edit the task title/priority → changes persist after reload.
4. **Complete**: toggle status to Done → Done styling applied; overdue flag clears.
5. **Delete**: click Delete → confirm → task removed from the list.
