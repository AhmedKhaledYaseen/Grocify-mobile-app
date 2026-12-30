import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import {
  GROCERY_CATEGORIES,
  type CreateGroceryItemInput,
  type GroceryItem,
} from '@/types/grocery'

interface CategoryStat {
  category: string
  count: number
}

interface GroceryContextValue {
  items: GroceryItem[]
  pendingItems: GroceryItem[]
  completedItems: GroceryItem[]
  pendingCount: number
  completedCount: number
  totalCount: number
  completionRate: number
  highPriorityRemaining: number
  totalPendingUnits: number
  categoryStats: CategoryStat[]
  activeCategoryGroups: number
  isLoading: boolean
  isRefreshing: boolean
  isClearingCompleted: boolean
  error: string | null
  refresh: () => Promise<void>
  addItem: (input: CreateGroceryItemInput) => Promise<boolean>
  togglePurchased: (id: string, purchased: boolean) => Promise<void>
  updateQuantity: (id: string, quantity: number) => Promise<void>
  deleteItem: (id: string) => Promise<void>
  clearCompleted: () => Promise<void>
}

const GroceryContext = createContext<GroceryContextValue | null>(null)

export function GroceryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<GroceryItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isClearingCompleted, setIsClearingCompleted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchItems = useCallback(async (showRefreshing = false) => {
    if (showRefreshing) {
      setIsRefreshing(true)
    }
    try {
      setError(null)
      const res = await fetch('/api/items')
      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`)
      }
      const data = (await res.json()) as { items?: GroceryItem[] }
      setItems(Array.isArray(data.items) ? data.items : [])
    } catch (err) {
      console.log('[GroceryContext] Failed to load items:', err)
      setError('Could not load your grocery list. Pull to retry.')
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    const loadInitial = async () => {
      try {
        const res = await fetch('/api/items')
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`)
        }
        const data = (await res.json()) as { items?: GroceryItem[] }
        if (active) {
          setItems(Array.isArray(data.items) ? data.items : [])
          setError(null)
        }
      } catch (err) {
        console.log('[GroceryContext] Failed to load items:', err)
        if (active) {
          setError('Could not load your grocery list. Pull to retry.')
        }
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    void loadInitial()
    return () => {
      active = false
    }
  }, [])

  const refresh = useCallback(async () => {
    await fetchItems(true)
  }, [fetchItems])

  const addItem = useCallback(async (input: CreateGroceryItemInput) => {
    try {
      setError(null)
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
      if (!res.ok) {
        throw new Error(`Create failed (${res.status})`)
      }
      const data = (await res.json()) as { item?: GroceryItem }
      if (data.item) {
        const created = data.item
        setItems((prev) => [created, ...prev])
      } else {
        await fetchItems(false)
      }
      return true
    } catch (err) {
      console.log('[GroceryContext] Failed to create item:', err)
      setError('Could not add item. Please try again.')
      return false
    }
  }, [fetchItems])

  const togglePurchased = useCallback(async (id: string, purchased: boolean) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, purchased, updated_at: Date.now() } : item
      )
    )
    try {
      const res = await fetch(`/api/items/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ purchased }),
      })
      if (!res.ok) throw new Error(`Toggle failed (${res.status})`)
      const data = (await res.json()) as { item?: GroceryItem }
      if (data.item) {
        const updated = data.item
        setItems((prev) => prev.map((it) => (it.id === id ? updated : it)))
      }
    } catch (err) {
      console.log('[GroceryContext] Toggle failed:', err)
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, purchased: !purchased } : item
        )
      )
    }
  }, [])

  const updateQuantity = useCallback(async (id: string, quantity: number) => {
    const nextQty = Math.max(1, Math.floor(quantity))
    let previousQty = nextQty
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          previousQty = item.quantity
          return { ...item, quantity: nextQty, updated_at: Date.now() }
        }
        return item
      })
    )
    try {
      const res = await fetch(`/api/items/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: nextQty }),
      })
      if (!res.ok) throw new Error(`Quantity update failed (${res.status})`)
      const data = (await res.json()) as { item?: GroceryItem }
      if (data.item) {
        const updated = data.item
        setItems((prev) => prev.map((it) => (it.id === id ? updated : it)))
      }
    } catch (err) {
      console.log('[GroceryContext] Quantity update failed:', err)
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: previousQty } : item
        )
      )
    }
  }, [])

  const deleteItem = useCallback(async (id: string) => {
    let removedItem: GroceryItem | undefined
    setItems((prev) => {
      removedItem = prev.find((it) => it.id === id)
      return prev.filter((it) => it.id !== id)
    })
    try {
      const res = await fetch(`/api/items/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error(`Delete failed (${res.status})`)
    } catch (err) {
      console.log('[GroceryContext] Delete failed:', err)
      if (removedItem) {
        const restored = removedItem
        setItems((prev) => [restored, ...prev])
      }
    }
  }, [])

  const clearCompleted = useCallback(async () => {
    setIsClearingCompleted(true)
    const previousItems = items
    setItems((prev) => prev.filter((it) => !it.purchased))
    try {
      const res = await fetch('/api/items/clear-purchased', {
        method: 'POST',
      })
      if (!res.ok) throw new Error(`Clear failed (${res.status})`)
    } catch (err) {
      console.log('[GroceryContext] Clear completed failed:', err)
      setItems(previousItems)
    } finally {
      setIsClearingCompleted(false)
    }
  }, [items])

  const value = useMemo<GroceryContextValue>(() => {
    const pendingItems = items.filter((i) => !i.purchased)
    const completedItems = items.filter((i) => i.purchased)
    const pendingCount = pendingItems.length
    const completedCount = completedItems.length
    const totalCount = items.length
    const completionRate =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
    const highPriorityRemaining = pendingItems.filter(
      (i) => i.priority.toLowerCase() === 'high'
    ).length
    const totalPendingUnits = pendingItems.reduce(
      (sum, item) => sum + Math.max(0, item.quantity),
      0
    )

    const countsMap = new Map<string, number>()
    for (const cat of GROCERY_CATEGORIES) {
      countsMap.set(cat, 0)
    }
    for (const item of items) {
      countsMap.set(item.category, (countsMap.get(item.category) ?? 0) + 1)
    }

    const categoryStats: CategoryStat[] = Array.from(countsMap.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count)

    const activeCategoryGroups = categoryStats.filter((c) => c.count > 0).length

    return {
      items,
      pendingItems,
      completedItems,
      pendingCount,
      completedCount,
      totalCount,
      completionRate,
      highPriorityRemaining,
      totalPendingUnits,
      categoryStats,
      activeCategoryGroups,
      isLoading,
      isRefreshing,
      isClearingCompleted,
      error,
      refresh,
      addItem,
      togglePurchased,
      updateQuantity,
      deleteItem,
      clearCompleted,
    }
  }, [
    items,
    isLoading,
    isRefreshing,
    isClearingCompleted,
    error,
    refresh,
    addItem,
    togglePurchased,
    updateQuantity,
    deleteItem,
    clearCompleted,
  ])

  return (
    <GroceryContext.Provider value={value}>{children}</GroceryContext.Provider>
  )
}

export function useGrocery() {
  const ctx = useContext(GroceryContext)
  if (!ctx) {
    throw new Error('useGrocery must be used inside GroceryProvider')
  }
  return ctx
}
