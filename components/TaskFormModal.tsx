"use client"

import { useEffect, useState } from 'react'
import type { Task, TaskFormInput, TaskPriority, TaskStatus } from '@/lib/types'

const PRIORITIES: TaskPriority[] = ['Low', 'Medium', 'High', 'Urgent']
const STATUSES: TaskStatus[] = ['Open', 'In Progress', 'Done']
const CATEGORIES = ['Work', 'Admin', 'Client', 'Personal']

interface TaskFormModalProps {
  open: boolean
  task: Task | null
  submitting: boolean
  error: string | null
  onSubmit: (input: TaskFormInput) => void
  onClose: () => void
}

export default function TaskFormModal({ open, task, submitting, error, onSubmit, onClose }: TaskFormModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('Medium')
  const [assignee, setAssignee] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState<TaskStatus>('Open')
  const [titleError, setTitleError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    setTitle(task?.title ?? '')
    setDescription(task?.description ?? '')
    setDueDate((task?.dueDate ?? '').slice(0, 10))
    setPriority(task?.priority ?? 'Medium')
    setAssignee(task?.assignee ?? '')
    setCategory(task?.category ?? '')
    setStatus(task?.status ?? 'Open')
    setTitleError(null)
  }, [open, task])

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setTitleError('Title is required.')
      return
    }
    if (trimmed.length > 200) {
      setTitleError('Title must be 200 characters or fewer.')
      return
    }
    setTitleError(null)
    onSubmit({
      title: trimmed,
      description: description.trim(),
      dueDate,
      priority,
      assignee: assignee.trim(),
      category,
      status,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-grey-900/70 px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-label={task ? 'Edit task' : 'New task'}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-ds-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-grey-900">{task ? 'Edit task' : 'New task'}</h2>
          <button type="button" className="ds-chip" onClick={onClose} aria-label="Close dialog">
            Close
          </button>
        </div>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="task-title" className="ds-label">Title *</label>
            <input
              id="task-title"
              className="ds-input"
              value={title}
              maxLength={200}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              aria-invalid={titleError !== null}
            />
            {titleError && (
              <p role="alert" className="mt-1 text-xs text-error-700">{titleError}</p>
            )}
          </div>
          <div>
            <label htmlFor="task-description" className="ds-label">Description</label>
            <textarea
              id="task-description"
              className="ds-input h-24 py-2"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="task-due" className="ds-label">Due date</label>
              <input
                id="task-due"
                type="date"
                className="ds-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="task-priority" className="ds-label">Priority</label>
              <select
                id="task-priority"
                className="ds-input"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="task-assignee" className="ds-label">Assignee</label>
              <input
                id="task-assignee"
                className="ds-input"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                placeholder="Optional name or email"
              />
            </div>
            <div>
              <label htmlFor="task-category" className="ds-label">Category</label>
              <select
                id="task-category"
                className="ds-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">No category</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="task-status" className="ds-label">Status</label>
              <select
                id="task-status"
                className="ds-input"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          {error && (
            <p role="alert" className="rounded-xl border border-error-300 bg-error-50 px-3 py-2 text-sm text-error-800">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="ds-btn-secondary" onClick={onClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="ds-btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
