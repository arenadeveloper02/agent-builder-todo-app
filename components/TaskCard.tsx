"use client"

import type { Task, TaskStatus } from '@/lib/types'

const STATUSES: TaskStatus[] = ['Open', 'In Progress', 'Done']

const PRIORITY_BADGE: Record<string, string> = {
  Urgent: 'border-error-300 bg-error-50 text-error-800',
  High: 'border-warning-300 bg-warning-50 text-warning-800',
  Medium: 'border-brand-600/30 bg-brand-50 text-brand-800',
  Low: 'border-grey-200 bg-grey-50 text-grey-700',
}

interface TaskCardProps {
  task: Task
  statusUpdating: boolean
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  onStatusChange: (task: Task, status: TaskStatus) => void
}

function formatDate(value: string | Date): string {
  const d = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(d.getTime())) return typeof value === 'string' ? value : ''
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'Done') return false
  const due = new Date(task.dueDate)
  if (Number.isNaN(due.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return due.getTime() < today.getTime()
}

export default function TaskCard({ task, statusUpdating, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const overdue = isOverdue(task)
  return (
    <article
      className={`rounded-2xl border bg-white p-4 shadow-ds-md transition-shadow duration-100 hover:shadow-ds-lg ${overdue ? 'border-error-300' : 'border-grey-200'}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={`break-words text-base font-semibold ${task.status === 'Done' ? 'text-grey-500 line-through' : 'text-grey-900'}`}>
              {task.title}
            </h3>
            <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${PRIORITY_BADGE[task.priority] ?? PRIORITY_BADGE.Low}`}>
              {task.priority} priority
            </span>
            {overdue && (
              <span className="inline-flex items-center rounded-full border border-error-300 bg-error-50 px-2 py-0.5 text-xs font-medium text-error-800">
                Overdue
              </span>
            )}
          </div>
          {task.description && <p className="mt-1 break-words text-sm text-grey-600">{task.description}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-grey-500">
            {task.dueDate && (
              <span className={overdue ? 'font-medium text-error-700' : ''}>Due {formatDate(task.dueDate)}</span>
            )}
            {task.assignee && <span>Assignee: {task.assignee}</span>}
            {task.category && <span>Category: {task.category}</span>}
            <span>Updated {formatDate(task.updatedAt)}</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" className="ds-chip" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button type="button" className="ds-chip text-error-700 hover:bg-error-50" onClick={() => onDelete(task)}>
            Delete
          </button>
        </div>
      </div>
      <div className="mt-3 inline-flex rounded-xl border border-grey-200 bg-grey-50 p-0.5" role="group" aria-label={`Status for ${task.title}`}>
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            disabled={statusUpdating}
            aria-pressed={task.status === s}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-100 disabled:cursor-not-allowed disabled:opacity-40 ${task.status === s ? 'bg-brand-600 text-white' : 'text-grey-600 hover:bg-white'}`}
            onClick={() => onStatusChange(task, s)}
          >
            {s}
          </button>
        ))}
      </div>
    </article>
  )
}
