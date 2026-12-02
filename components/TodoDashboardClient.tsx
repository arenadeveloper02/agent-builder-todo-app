"use client"

import { useCallback, useEffect, useMemo, useState } from 'react'
import type { SortKey, Task, TaskFilters, TaskFormInput, TaskStatus } from '@/lib/types'
import { useArenaEmailId } from '@/components/arena-email-provider'
import FilterBar from '@/components/FilterBar'
import TaskCard from '@/components/TaskCard'
import TaskFormModal from '@/components/TaskFormModal'
import ConfirmDialog from '@/components/ConfirmDialog'

const PRIORITY_ORDER: Record<string, number> = { Urgent: 0, High: 1, Medium: 2, Low: 3 }

interface ListResponse {
  success: boolean
  data: Task[]
  error: string | null
}

interface MutationResponse {
  success: boolean
  data: Task | null
  error: string | null
}

export default function TodoDashboardClient() {
  const emailId = useArenaEmailId()

  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [listError, setListError] = useState<string | null>(null)
  const [filters, setFilters] = useState<TaskFilters>({ assignee: '', priority: '', category: '', status: '' })
  const [sortKey, setSortKey] = useState<SortKey>('dueDate')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [deletingTask, setDeletingTask] = useState<Task | null>(null)
  const [mutating, setMutating] = useState(false)
  const [mutationError, setMutationError] = useState<string | null>(null)
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null)

  const loadTasks = useCallback(async () => {
    setLoading(true)
    setListError(null)
    try {
      const params = new URLSearchParams()
      if (filters.assignee) params.set('assignee', filters.assignee)
      if (filters.priority) params.set('priority', filters.priority)
      if (filters.category) params.set('category', filters.category)
      if (filters.status) params.set('status', filters.status)
      const query = params.toString()
      const res = await fetch(query ? `/api/todos?${query}` : '/api/todos')
      const json = (await res.json()) as ListResponse
      if (!json.success) {
        setListError(json.error ?? 'Failed to load tasks.')
        setTasks([])
      } else {
        setTasks(json.data)
      }
    } catch {
      setListError('Network error while loading tasks. Please try again.')
      setTasks([])
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    void loadTasks()
  }, [loadTasks])

  const sortedTasks = useMemo(() => {
    const copy = [...tasks]
    if (sortKey === 'priority') {
      copy.sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 9) - (PRIORITY_ORDER[b.priority] ?? 9))
    } else {
      copy.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return a.dueDate.localeCompare(b.dueDate)
      })
    }
    return copy
  }, [tasks, sortKey])

  const doneCount = useMemo(() => tasks.filter((t) => t.status === 'Done').length, [tasks])

  const openCreateModal = () => {
    setEditingTask(null)
    setMutationError(null)
    setModalOpen(true)
  }

  const openEditModal = (task: Task) => {
    setEditingTask(task)
    setMutationError(null)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(null)
    setMutationError(null)
  }

  const handleFormSubmit = async (input: TaskFormInput) => {
    setMutating(true)
    setMutationError(null)
    try {
      const res = editingTask
        ? await fetch(`/api/todos/${editingTask.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
          })
        : await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(input),
          })
      const json = (await res.json()) as MutationResponse
      if (!json.success) {
        setMutationError(json.error ?? 'The request failed. Please try again.')
        return
      }
      setModalOpen(false)
      setEditingTask(null)
      await loadTasks()
    } catch {
      setMutationError('Network error. Please try again.')
    } finally {
      setMutating(false)
    }
  }

  const handleStatusChange = async (task: Task, status: TaskStatus) => {
    if (task.status === status) return
    setStatusUpdatingId(task.id)
    setListError(null)
    try {
      const res = await fetch(`/api/todos/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      const json = (await res.json()) as MutationResponse
      if (json.success && json.data) {
        const updated = json.data
        setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)))
      } else {
        setListError(json.error ?? 'Failed to update task status.')
      }
    } catch {
      setListError('Network error while updating status. Please try again.')
    } finally {
      setStatusUpdatingId(null)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!deletingTask) return
    setMutating(true)
    try {
      const res = await fetch(`/api/todos/${deletingTask.id}`, { method: 'DELETE' })
      const json = (await res.json()) as { success: boolean; error: string | null }
      if (!json.success) {
        setListError(json.error ?? 'Failed to delete the task.')
      } else {
        setDeletingTask(null)
        await loadTasks()
      }
    } catch {
      setListError('Network error while deleting the task. Please try again.')
    } finally {
      setMutating(false)
    }
  }

  return (
    <div className="min-h-screen bg-grey-50">
      <header className="border-b border-grey-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-grey-900">Team Todos</h1>
            <p className="text-sm text-grey-600">
              {emailId ? `Signed in as ${emailId}` : 'Shared team task board'}
            </p>
          </div>
          <button type="button" className="ds-btn-primary" onClick={openCreateModal}>
            + New task
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <FilterBar
          filters={filters}
          sortKey={sortKey}
          emailId={emailId}
          onFiltersChange={setFilters}
          onSortChange={setSortKey}
        />

        {listError && (
          <div
            role="alert"
            className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-error-300 bg-error-50 px-4 py-3 text-sm text-error-800"
          >
            <span>{listError}</span>
            <button type="button" className="ds-chip" onClick={() => void loadTasks()}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="space-y-3" aria-live="polite" aria-busy="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl border border-grey-200 bg-white" />
            ))}
            <p className="text-center text-sm text-grey-500">Loading tasks...</p>
          </div>
        ) : sortedTasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-grey-300 bg-white px-6 py-12 text-center">
            <h2 className="text-base font-semibold text-grey-900">No tasks found</h2>
            <p className="mt-1 text-sm text-grey-600">
              {listError
                ? 'Resolve the error above and retry.'
                : 'Try clearing the filters or create the first task for your team.'}
            </p>
            <button type="button" className="ds-btn-primary mt-4" onClick={openCreateModal}>
              + New task
            </button>
          </div>
        ) : (
          <>
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-grey-500">
              {sortedTasks.length} task{sortedTasks.length === 1 ? '' : 's'} - {doneCount} done
            </p>
            <ul className="space-y-3">
              {sortedTasks.map((task) => (
                <li key={task.id}>
                  <TaskCard
                    task={task}
                    statusUpdating={statusUpdatingId === task.id}
                    onEdit={openEditModal}
                    onDelete={setDeletingTask}
                    onStatusChange={handleStatusChange}
                  />
                </li>
              ))}
            </ul>
          </>
        )}
      </main>

      <TaskFormModal
        open={modalOpen}
        task={editingTask}
        submitting={mutating}
        error={mutationError}
        onSubmit={handleFormSubmit}
        onClose={closeModal}
      />

      <ConfirmDialog
        open={deletingTask !== null}
        title="Delete task"
        message={deletingTask ? `Delete "${deletingTask.title}"? This cannot be undone.` : ''}
        busy={mutating}
        onConfirm={() => void handleDeleteConfirm()}
        onCancel={() => setDeletingTask(null)}
      />
    </div>
  )
}
