import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createTask, isTaskPriority, isTaskStatus, listTasks } from '@/lib/arena-todo'
import type { TaskFormInput } from '@/lib/types'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const result = await listTasks({
    assignee: params.get('assignee') ?? undefined,
    priority: params.get('priority') ?? undefined,
    category: params.get('category') ?? undefined,
    status: params.get('status') ?? undefined,
  })
  return NextResponse.json(result, { status: result.success ? 200 : 502 })
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) {
    return NextResponse.json({ success: false, data: null, error: 'Invalid JSON body.' }, { status: 400 })
  }

  const title = typeof body.title === 'string' ? body.title.trim() : ''
  if (!title) {
    return NextResponse.json({ success: false, data: null, error: 'Title is required.' }, { status: 400 })
  }
  if (title.length > 200) {
    return NextResponse.json(
      { success: false, data: null, error: 'Title must be 200 characters or fewer.' },
      { status: 400 }
    )
  }

  const input: TaskFormInput = {
    title,
    description: typeof body.description === 'string' ? body.description : '',
    dueDate: typeof body.dueDate === 'string' ? body.dueDate : '',
    priority: isTaskPriority(body.priority) ? body.priority : 'Medium',
    assignee: typeof body.assignee === 'string' ? body.assignee : '',
    category: typeof body.category === 'string' ? body.category : '',
    status: isTaskStatus(body.status) ? body.status : 'Open',
  }

  const result = await createTask(input)
  return NextResponse.json(result, { status: result.success ? 200 : 502 })
}
