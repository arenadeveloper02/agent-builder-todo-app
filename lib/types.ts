export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent'
export type TaskStatus = 'Open' | 'In Progress' | 'Done'
export type SortKey = 'dueDate' | 'priority'

export interface Task {
  id: string
  title: string
  description: string | null
  dueDate: string | null
  priority: TaskPriority
  assignee: string | null
  category: string | null
  status: TaskStatus
  createdAt: string
  updatedAt: string
}

export interface TaskFormInput {
  title: string
  description: string
  dueDate: string
  priority: TaskPriority
  assignee: string
  category: string
  status: TaskStatus
}

export interface TaskFilters {
  assignee: string
  priority: string
  category: string
  status: string
}

export interface TaskListFilters {
  assignee?: string
  priority?: string
  category?: string
  status?: string
}

export interface ApiResult<T> {
  success: boolean
  data: T | null
  error: string | null
}
