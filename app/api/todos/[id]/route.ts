import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { deleteTask, isTaskPriority, isTaskStatus, updateTask } from '@/lib/arena-todo'

export const dynamic = 'force-dynamic'

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  if (!id) {
    return NextResponse.json({ success: false, data: null, error: 'Task id is required.' }, { status: 400 })
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) {
    return NextResponse.json({ success: false, data: null, error: 'Invalid JSON body.' }, { status: 400 })
  }

  const patch: Record<string, unknown> = {}

  if (typeof body.title === 'string') {
    const title = body.title.trim()
    if (!title) {
      return NextResponse.json({ success: false, data: null, error: 'Title is required.' }, { status: 400 })
    }
    if (title.length > 200) {
      return NextResponse.json(
        { success: false, data: null, error: 'Title must be 200 characters or fewer.' },
        { status: 400 }
      )
    }
    patch.title = title
  }
  if (typeof body.description === 'string') patch.description = body.description
  if (typeof body.dueDate === 'string') patch.dueDate = body.dueDate
  if (isTaskPriority(body.priority)) patch.priority = body.priority
  if (typeof body.assignee === 'string') patch.assignee = body.assignee
  if (typeof body.category === 'string') patch.category = body.category
  if (isTaskStatus(body.status)) patch.status = body.status

  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ success: false, data: null, error: 'No valid fields to update.' }, { status: 400 })
  }

  const result = await updateTask(id, patch)
  return NextResponse.json(result, { status: result.success ? 200 : 502 })
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  if (!id) {
    return NextResponse.json({ success: false, data: null, error: 'Task id is required.' }, { status: 400 })
  }
  const result = await deleteTask(id)
  return NextResponse.json(
    { success: result.success, data: result.success ? { id } : null, error: result.error },
    { status: result.success ? 200 : 502 }
  )
}
