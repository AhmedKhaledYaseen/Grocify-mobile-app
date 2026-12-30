import { clearPurchasedItems } from '@/lib/server/db-actions'

export async function POST() {
  try {
    await clearPurchasedItems()
    return Response.json({ cleared: true })
  } catch (error) {
    console.error('[API POST /api/items/clear-purchased] Error:', error)
    return Response.json(
      { error: 'Failed to clear completed items.' },
      { status: 500 }
    )
  }
}
