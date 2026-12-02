"use client"

import { useEffect, useState } from 'react'
import type { SortKey, TaskFilters } from '@/lib/types'

const PRIORITY_OPTIONS = ['Low', 'Medium', 'High', 'Urgent']
const CATEGORY_OPTIONS = ['Work', 'Admin', 'Client', 'Personal']
const STATUS_OPTIONS = ['Open', 'In Progress', 'Done']

interface FilterBarProps {
  filters: TaskFilters
  sortKey: SortKey
  emailId: string | null
  onFiltersChange: (filters: TaskFilters) => void
  onSortChange: (sortKey: SortKey) => void
}

export default function FilterBar({ filters, sortKey, emailId, onFiltersChange, onSortChange }: FilterBarProps) {
  const [assigneeDraft, setAssigneeDraft] = useState(filters.assignee)

  useEffect(() => {
    setAssigneeDraft(filters.assignee)
  }, [filters.assignee])

  const commitAssignee = () => {
    const next = assigneeDraft.trim()
    if (next !== filters.assignee) {
      onFiltersChange({ ...filters, assignee: next })
    }
  }

  const hasFilters =
    filters.assignee !== '' || filters.priority !== '' || filters.category !== '' || filters.status !== ''

  return (
    <section aria-label="Task filters and sorting" className="mb-6 rounded-2xl border border-grey-200 bg-white p-4 shadow-ds-md">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="filter-assignee" className="ds-label">Assignee</label>
          <input
            id="filter-assignee"
            className="ds-input"
            placeholder="Any assignee"
            value={assigneeDraft}
            onChange={(e) => setAssigneeDraft(e.target.value)}
            onBlur={commitAssignee}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitAssignee()
            }}
          />
        </div>
        <div>
          <label htmlFor="filter-priority" className="ds-label">Priority</label>
          <select
            id="filter-priority"
            className="ds-input"
            value={filters.priority}
            onChange={(e) => onFiltersChange({ ...filters, priority: e.target.value })}
          >
            <option value="">All priorities</option>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-category" className="ds-label">Category</label>
          <select
            id="filter-category"
            className="ds-input"
            value={filters.category}
            onChange={(e) => onFiltersChange({ ...filters, category: e.target.value })}
          >
            <option value="">All categories</option>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-status" className="ds-label">Status</label>
          <select
            id="filter-status"
            className="ds-input"
            value={filters.status}
            onChange={(e) => onFiltersChange({ ...filters, status: e.target.value })}
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sort-key" className="ds-label">Sort by</label>
          <select
            id="sort-key"
            className="ds-input"
            value={sortKey}
            onChange={(e) => onSortChange(e.target.value === 'priority' ? 'priority' : 'dueDate')}
          >
            <option value="dueDate">Due date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {emailId && (
          <button
            type="button"
            className="ds-chip"
            onClick={() => onFiltersChange({ ...filters, assignee: emailId })}
          >
            My tasks
          </button>
        )}
        {hasFilters && (
          <button
            type="button"
            className="ds-chip"
            onClick={() => onFiltersChange({ assignee: '', priority: '', category: '', status: '' })}
          >
            Clear filters
          </button>
        )}
      </div>
    </section>
  )
}
