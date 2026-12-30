import {
  deleteGroceryItem,
  setGroceryItemPurchased,
  updateGroceryItemQuantity,
} from '@/lib/server/db-actions'

export async function PATCH(
  request: Request,
  params: Record<string, string>
) {
  try {
    const id = params.id
    if (!id) {
      return Response.json({ error: 'Item ID is required.' }, { status: 400 })
    }

    const body = (await request.json()) as {
      purchased?: unknown
      quantity?: unknown
    }

    let updated = null

    if (typeof body.purchased === 'boolean') {
      updated = await setGroceryItemPurchased(id, body.purchased)
    }

    if (typeof body.quantity === 'number' && Number.isFinite(body.quantity)) {
      updated = await updateGroceryItemQuantity(id, body.quantity)
    }

    if (!updated) {
      return Response.json({ error: 'Item not found.' }, { status: 404 })
    }

    return Response.json({ item: updated })
  } catch (error) {
    console.error('[API PATCH /api/items/[id]] Error:', error)
    return Response.json(
      { error: 'Failed to update grocery item.' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _request: Request,
  params: Record<string, string>
) {
  try {
    const id = params.id
    if (!id) {
      return Response.json({ error: 'Item ID is required.' }, { status: 400 })
    }

    await deleteGroceryItem(id)
    return Response.json({ deleted: true })
  } catch (error) {
    console.error('[API DELETE /api/items/[id]] Error:', error)
    return Response.json(
      { error: 'Failed to delete grocery item.' },
      { status: 500 }
    )
  }
}
