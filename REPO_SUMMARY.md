# Repository Summary: Team Todo Web App

> Auto-maintained by Sim Development. Last updated: 2026-12-02T10:34:05.912Z.

## Overview

Arena-embedded team todo board (Next.js 16 App Router) whose task CRUD is fully backed by the Arena 'Team Todos' workflow API. The browser only talks to local /api/todos route handlers, which call the Arena workflow execute endpoint server-side with secret env vars (ARENA_TODO_API_URL / ARENA_TODO_API_KEY). Includes the Arena emailId iframe gate, access-denied page, Arena DS tokens, filters, sorting, overdue flags, create/edit modal, status toggle, and delete confirmation.

**Repository:** `agent-builder-todo-app`  
**File count:** 32

## Features

- Task list backed by the Arena 'Team Todos' workflow API (create / list / update / delete) — no local todo database
- Server-only API proxy: browser → /api/todos → Arena workflow execute endpoint (API key never exposed to the client)
- Filter bar: assignee (text), priority, category, status + one-click 'My tasks' filter using the Arena emailId
- Sort by due date or priority
- Overdue visual flag when dueDate < today and status ≠ Done (label + color, not color alone)
- Add-task modal with inline validation (title required, max 200 chars) and Escape-to-close
- Edit task, Open / In Progress / Done status toggle, delete with confirmation dialog
- Loading, empty, and error states for list and mutations with retry
- Arena emailId gate: middleware query/cookie check, access-denied page, ArenaEmailProvider + useArenaEmailId
- Arena DS styling: Poppins, brand blue #1A73E8, --ds-* tokens, responsive and keyboard accessible

## Tech Stack

- Next.js 16.2.12 (App Router)
- React 19.0.0
- Tailwind CSS v3
- TypeScript
- Prisma + PostgreSQL (Neon on Vercel)

## Infrastructure

- **Neon project ID:** `proud-wildflower-15022591` — managed by Sim Development; do not delete or replace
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
- `.gitignore`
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
- `.gitignore`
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

- **Updated at:** 2026-12-02T10:34:05.912Z
- **Request:** Build the Team Todo Web App UI with the Arena Development block (Next.js app → GitHub → Vercel). Do NOT create a files/Apps/*.html prototype.

I am attaching:
1) The Agent PRD for Team Todo Web App
2) The deployed Arena workflow API curl (use this as the only backend)

## Goal
Generate a new Arena Development app that implements the PRD frontend and calls our existing Arena workflow API for all CRUD. Do not create a separate Neon/Prisma todo database as the source of truth — tasks live in the Arena "Team Todos" table via the workflow API.

## How to build it
1. Read the attached PRD and curl.
2. Call invoke_integration_tool with toolId "arena_development_generate_app" (Generate mode).
3. repoName: team-todo-web-app
4. Put a complete, actionable userInput spec into the tool (do not ask me to fill the Development block manually unless generation fails).

## API wiring (from the attached curl)
- Parse method, URL, headers, and JSON body shape from the curl.
- Auth: use X-API-Key / Bearer exactly as in the curl.
- Typical Arena execute body shape if present: { "input": { ... } } — match the curl exactly.
- Expected actions from the PRD: create | list | update | delete (plus fields/filters for list/update).
- Expected response shape: { success, data, error } — handle both success and error.

### Security (required)
- NEVER put the API key in client-side JS or NEXT_PUBLIC_* env vars.
- Call the Arena workflow only from Next.js Route Handlers / server code.
- Store secrets as server env vars, e.g.:
  - ARENA_TODO_API_URL
  - ARENA_TODO_API_KEY
- Browser → /api/todos/* (our app) → Arena workflow execute endpoint.
- Sanitize titles/descriptions against XSS when rendering.

## Product requirements to implement (v1)
Pages/UI:
- Single primary page (or / and /tasks) with:
  - Filter bar: assignee, priority, category, status
  - Sort: due date, priority
  - Task list with overdue visual flag (dueDate < today AND status ≠ Done)
  - Add task form/modal
  - Edit task
  - Status toggle: Open / In Progress / Done
  - Delete with confirmation

Fields:
- title (required, max 200)
- description (optional)
- dueDate (optional)
- priority: Low | Medium | High | Urgent (default Medium)
- assignee (optional string)
- category (optional; Work/Admin/Client/Personal for v1)
- status: Open | In Progress | Done (default Open)
- id, createdAt, updatedAt from API

States:
- loading, empty, error for list and mutations
- inline validation (reject empty title)
- responsive desktop/mobile
- keyboard accessible
- priority shown by label + color (not color alone)

## Arena Development constraints
- Arena iframe app: honor emailId gate (?emailId=... / cookie). Keep access-denied page.
- Use getArenaEmailId() / useArenaEmailId() where user identity is useful (e.g. default “My tasks” filter by emailId when assignee matches).
- Follow Arena DS / generated app conventions; do not strip Arena middleware/provider.
- Keep updatedAt on any local models if you create helper tables — but todos themselves come from the Arena API.
- No AI features, reminders, Slack/Gmail, subtasks, comments, or attachments in v1.

## After generation
- Return: app name, repo/GitHub URL, Vercel URL, env vars I must set, and a short test checklist:
  create → list → update → complete → delete against the live API.
- If generation needs the exact curl values, extract them from my attachment; ask only if something critical is missing.

API -

1. Create a task
curl -X POST \
 -H "X-API-Key: sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X" \
 -H "X-Sim-Email: hanuvendra.pandey@position2.com" \
 -H "Content-Type: application/json" \
 -d '{"input":{"action":"create","title":"Prepare Q1 client report","description":"Compile metrics and draft the summary deck","dueDate":"2026-12-15","priority":"High","assignee":"Hanuvendra","category":"Client","status":"Open"}}' \
 https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute

Response -
{
    "data": {
        "runId": "41cef346-235d-4673-898c-d81e81a04fcd",
        "workflowId": "868f89f2-a48f-4afe-ac1a-e190927a9a59",
        "status": "completed",
        "output": {
            "data": {
                "success": true,
                "data": {
                    "id": "row_9cbdb1d4d3bf49e786c3d01b4c03d12f",
                    "data": {
                        "description": "Compile metrics and draft the summary deck",
                        "updatedAt": "2026-12-02T10:16:23.010Z",
                        "priority": "High",
                        "title": "Prepare Q1 client report",
                        "dueDate": "2026-12-15",
                        "status": "Open",
                        "category": "Client",
                        "createdAt": "2026-12-02T10:16:23.010Z",
                        "assignee": "Hanuvendra"
                    },
                    "executions": {},
                    "position": 0,
                    "orderKey": "a0DPXg9t",
                    "createdAt": "2026-12-02T10:16:23.060Z",
                    "updatedAt": "2026-12-02T10:16:23.060Z"
                },
                "error": null
            },
            "status": 200,
            "headers": {
                "Content-Type": "application/json"
            }
        },
        "blockOutputs": null,
        "error": null,
        "startedAt": "2026-12-02T10:16:22.844Z",
        "endedAt": "2026-12-02T10:16:23.092Z",
        "durationMs": 247.62848300114274
    }
}

2. List all tasks
curl -X POST \
 -H "X-API-Key: sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X" \
 -H "X-Sim-Email: hanuvendra.pandey@position2.com" \
 -H "Content-Type: application/json" \
 -d '{"input":{"action":"list"}}' \
 https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute

Response -
{
    "data": {
        "runId": "beb20b7b-7784-46d0-83fd-442fe53a5ad1",
        "workflowId": "868f89f2-a48f-4afe-ac1a-e190927a9a59",
        "status": "completed",
        "output": {
            "data": {
                "success": true,
                "data": [
                    {
                        "id": "row_9cbdb1d4d3bf49e786c3d01b4c03d12f",
                        "description": "Compile metrics and draft the summary deck",
                        "updatedAt": "2026-12-02T10:16:23.010Z",
                        "priority": "High",
                        "title": "Prepare Q1 client report",
                        "dueDate": "2026-12-15",
                        "status": "Open",
                        "category": "Client",
                        "createdAt": "2026-12-02T10:16:23.010Z",
                        "assignee": "Hanuvendra"
                    }
                ],
                "error": null
            },
            "status": 200,
            "headers": {
                "Content-Type": "application/json"
            }
        },
        "blockOutputs": null,
        "error": null,
        "startedAt": "2026-12-02T10:17:31.236Z",
        "endedAt": "2026-12-02T10:17:31.347Z",
        "durationMs": 110.30002100020647
    }
}

3. List tasks with filters -
curl -X POST \
 -H "X-API-Key: sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X" \
 -H "X-Sim-Email: hanuvendra.pandey@position2.com" \
 -H "Content-Type: application/json" \
 -d '{"input":{"action":"list","filterAssignee":"Hanuvendra","filterPriority":"High","filterCategory":"Client","filterStatus":"Open"}}' \
 https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute

Response -
{
    "data": {
        "runId": "e417e27d-08d9-48c0-96e9-76232010d4b4",
        "workflowId": "868f89f2-a48f-4afe-ac1a-e190927a9a59",
        "status": "completed",
        "output": {
            "data": {
                "success": true,
                "data": [
                    {
                        "id": "row_9cbdb1d4d3bf49e786c3d01b4c03d12f",
                        "description": "Compile metrics and draft the summary deck",
                        "updatedAt": "2026-12-02T10:16:23.010Z",
                        "priority": "High",
                        "title": "Prepare Q1 client report",
                        "dueDate": "2026-12-15",
                        "status": "Open",
                        "category": "Client",
                        "createdAt": "2026-12-02T10:16:23.010Z",
                        "assignee": "Hanuvendra"
                    }
                ],
                "error": null
            },
            "status": 200,
            "headers": {
                "Content-Type": "application/json"
            }
        },
        "blockOutputs": null,
        "error": null,
        "startedAt": "2026-12-02T10:19:14.416Z",
        "endedAt": "2026-12-02T10:19:14.540Z",
        "durationMs": 123.49924300052226
    }
}

4. Update a task -
curl -X POST \
 -H "X-API-Key: sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X" \
 -H "X-Sim-Email: hanuvendra.pandey@position2.com" \
 -H "Content-Type: application/json" \
 -d '{"input":{"action":"update","id":"row_REPLACE_WITH_TASK_ID","status":"Done"}}' \
 https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute

Response -
{
    "data": {
        "runId": "a5df0fdc-85f3-4794-8c4f-08fd6b975d62",
        "workflowId": "868f89f2-a48f-4afe-ac1a-e190927a9a59",
        "status": "completed",
        "output": {
            "data": {
                "success": true,
                "data": {
                    "id": "row_9cbdb1d4d3bf49e786c3d01b4c03d12f",
                    "data": {
                        "description": "Compile metrics and draft the summary deck",
                        "updatedAt": "2026-12-02T10:20:23.396Z",
                        "priority": "High",
                        "title": "Prepare Q1 client report",
                        "dueDate": "2026-12-15",
                        "status": "Done",
                        "category": "Client",
                        "createdAt": "2026-12-02T10:16:23.010Z",
                        "assignee": "Hanuvendra"
                    },
                    "position": 0,
                    "createdAt": "2026-12-02T10:16:23.060Z",
                    "updatedAt": "2026-12-02T10:20:23.435Z"
                },
                "error": null
            },
            "status": 200,
            "headers": {
                "Content-Type": "application/json"
            }
        },
        "blockOutputs": null,
        "error": null,
        "startedAt": "2026-12-02T10:20:23.357Z",
        "endedAt": "2026-12-02T10:20:23.463Z",
        "durationMs": 105.52989799901843
    }
}

5. Delete a task -
curl -X POST \
 -H "X-API-Key: sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X" \
 -H "X-Sim-Email: hanuvendra.pandey@position2.com" \
 -H "Content-Type: application/json" \
 -d '{"input":{"action":"delete","id":"row_REPLACE_WITH_TASK_ID"}}' \
 https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute
Response -
{
    "data": {
        "runId": "7912e0ef-1f18-4e9d-874f-1350492c3ee3",
        "workflowId": "868f89f2-a48f-4afe-ac1a-e190927a9a59",
        "status": "completed",
        "output": {
            "data": {
                "success": true,
                "data": {
                    "id": "row_9cbdb1d4d3bf49e786c3d01b4c03d12f"
                },
                "error": null
            },
            "status": 200,
            "headers": {
                "Content-Type": "application/json"
            }
        },
        "blockOutputs": null,
        "error": null,
        "startedAt": "2026-12-02T10:21:12.739Z",
        "endedAt": "2026-12-02T10:21:12.820Z",
        "durationMs": 81.33861400000751
    }
}
