// Server-only client for the Arena "Team Todos" workflow API.
// NEVER import this module from a Client Component.
import type { ApiResult, Task, TaskFormInput, TaskListFilters, TaskPriority, TaskStatus } from './types'

// Environment variables take precedence; fall back to the configured Arena workflow credentials
// so the app works even when Vercel env vars are not set.
const DEFAULT_API_URL = 'https://agent.thearena.ai/api/v2/workflows/868f89f2-a48f-4afe-ac1a-e190927a9a59/execute'
const DEFAULT_API_KEY = 'sk-sim-KmTKCqPg4hlSj5hoOxmCx6Pz9z1bFD2X'
const DEFAULT_API_EMAIL = 'hanuvendra.pandey@position2.com'

const API_URL = process.env.ARENA_TODO_API_URL?.trim() || DEFAULT_API_URL
const API_KEY = process.env.ARENA_TODO_API_KEY?.trim() || DEFAULT_API_KEY
const API_EMAIL = process.env.ARENA_TODO_API_EMAIL?.trim() || DEFAULT_API_EMAIL

const PRIORITIES: TaskPriority[] = ['Low', 'Medium', 'High', 'Urgent']
const STATUSES: TaskStatus[] = ['Open', 'In Progress', 'Done']

export function isTaskPriority(value: unknown): value is TaskPriority {
  return typeof value === 'string' && (PRIORITIES as string[]).includes(value)
}

export function isTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === 'string' && (STATUSES as string[]).includes(value)
}

interface WorkflowPayload {
  success?: boolean
  data?: unknown
  error?: string | null
}

interface WorkflowEnvelope {
  data?: {
    output?: {
      data?: WorkflowPayload
    }
    error?: string | null
  }
  error?: string
}

async function executeWorkflow(
  input: Record<string, unknown>
): Promise<{ success: boolean; data: unknown; error: string | null }> {
  if (!API_URL || !API_KEY) {
    return {
      success: false,
      data: null,
      error: 'Arena workflow API is not configured. Set ARENA_TODO_API_URL and ARENA_TODO_API_KEY.',
    }
  }
  try {
    const headers: Record<string, string> = {
      'X-API-Key': API_KEY,
      'Content-Type': 'application/json',
    }
    if (API_EMAIL) headers['X-Sim-Email'] = API_EMAIL

    const res = await fetch(API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({ input }),
      cache: 'no-store',
    })

    const json = (await res.json().catch(() => null)) as WorkflowEnvelope | null
    if (!res.ok) {
      const message = json?.error ?? json?.data?.error ?? `Workflow request failed with status ${res.status}`
      return { success: false, data: null, error: message }
    }

    const payload = json?.data?.output?.data
    if (!payload || payload.success !== true) {
      const message = payload?.error ?? json?.data?.error ?? 'The workflow returned an unsuccessful response.'
      return { success: false, data: null, error: message }
    }

    return { success: true, data: payload.data ?? null, error: null }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected error calling the Arena workflow.'
    return { success: false, data: null, error: message }
  }
}

function asString(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 ? value : null
}

function normalizeTask(raw: unknown): Task | null {
  if (!raw || typeof raw !== 'object') return null
  const record = raw as Record<string, unknown>
  const nested =
    record.data && typeof record.data === 'object' && !Array.isArray(record.data)
      ? (record.data as Record<string, unknown>)
      : null
  const fields = nested ?? record

  const id = asString(record.id) ?? asString(fields.id)
  const title = asString(fields.title)
  if (!id || !title) return null

  const priorityRaw = asString(fields.priority)
  const statusRaw = asString(fields.status)
  const now = new Date().toISOString()

  return {
    id,
    title,
    description: asString(fields.description),
    dueDate: asString(fields.dueDate),
    priority: isTaskPriority(priorityRaw) ? priorityRaw : 'Medium',
    assignee: asString(fields.assignee),
    category: asString(fields.category),
    status: isTaskStatus(statusRaw) ? statusRaw : 'Open',
    createdAt: asString(fields.createdAt) ?? asString(record.createdAt) ?? now,
    updatedAt: asString(fields.updatedAt) ?? asString(record.updatedAt) ?? now,
  }
}

export async function listTasks(
  filters: TaskListFilters
): Promise<{ success: boolean; data: Task[]; error: string | null }> {
  const input: Record<string, unknown> = { action: 'list' }
  if (filters.assignee) input.filterAssignee = filters.assignee
  if (filters.priority) input.filterPriority = filters.priority
  if (filters.category) input.filterCategory = filters.category
  if (filters.status) input.filterStatus = filters.status

  const result = await executeWorkflow(input)
  if (!result.success) return { success: false, data: [], error: result.error }

  const rows = Array.isArray(result.data) ? result.data : []
  const tasks = rows.map(normalizeTask).filter((t): t is Task => t !== null)
  return { success: true, data: tasks, error: null }
}

export async function createTask(input: TaskFormInput): Promise<ApiResult<Task>> {
  const payload: Record<string, unknown> = {
    action: 'create',
    title: input.title,
    priority: input.priority,
    status: input.status,
  }
  if (input.description) payload.description = input.description
  if (input.dueDate) payload.dueDate = input.dueDate
  if (input.assignee) payload.assignee = input.assignee
  if (input.category) payload.category = input.category

  const result = await executeWorkflow(payload)
  if (!result.success) return { success: false, data: null, error: result.error }

  const task = normalizeTask(result.data)
  if (!task) return { success: false, data: null, error: 'The workflow returned an unexpected task payload.' }
  return { success: true, data: task, error: null }
}

const UPDATABLE_FIELDS = ['title', 'description', 'dueDate', 'priority', 'assignee', 'category', 'status'] as const

export async function updateTask(id: string, patch: Record<string, unknown>): Promise<ApiResult<Task>> {
  const payload: Record<string, unknown> = { action: 'update', id }
  for (const field of UPDATABLE_FIELDS) {
    const value = patch[field]
    if (typeof value === 'string') payload[field] = value
  }

  const result = await executeWorkflow(payload)
  if (!result.success) return { success: false, data: null, error: result.error }

  const task = normalizeTask(result.data)
  if (!task) return { success: false, data: null, error: 'The workflow returned an unexpected task payload.' }
  return { success: true, data: task, error: null }
}

export async function deleteTask(id: string): Promise<{ success: boolean; error: string | null }> {
  const result = await executeWorkflow({ action: 'delete', id })
  return { success: result.success, error: result.error }
}
