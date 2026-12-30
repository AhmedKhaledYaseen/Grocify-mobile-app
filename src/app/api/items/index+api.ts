import {
  createGroceryItem,
  listGroceryItems,
} from '@/lib/server/db-actions'

export async function GET() {
  try {
    const items = await listGroceryItems()
    return Response.json({ items })
  } catch (error) {
    console.error('[API GET /api/items] Error:', error)
    return Response.json(
      { error: 'Failed to load grocery items.' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: unknown
      category?: unknown
      quantity?: unknown
      priority?: unknown
    }

    const name = typeof body.name === 'string' ? body.name.trim() : ''
    if (!name) {
      return Response.json(
        { error: 'Item name is required.' },
        { status: 400 }
      )
    }

    const category =
      typeof body.category === 'string' && body.category.trim()
        ? body.category.trim()
        : 'Produce'
    const rawQty =
      typeof body.quantity === 'number'
        ? body.quantity
        : Number.parseInt(String(body.quantity ?? '1'), 10)
    const quantity = Number.isFinite(rawQty) && rawQty > 0 ? Math.floor(rawQty) : 1
    const priority =
      body.priority === 'low' || body.priority === 'high' ? body.priority : 'medium'

    const item = await createGroceryItem({
      name,
      category,
      quantity,
      priority,
    })

    return Response.json({ item }, { status: 201 })
  } catch (error) {
    console.error('[API POST /api/items] Error:', error)
    return Response.json(
      { error: 'Failed to create grocery item.' },
      { status: 500 }
    )
  }
}
