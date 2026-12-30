export const GROCERY_CATEGORIES = [
  'Produce',
  'Dairy',
  'Bakery',
  'Pantry',
  'Snacks',
] as const

export type GroceryCategory = (typeof GROCERY_CATEGORIES)[number]

export const GROCERY_PRIORITIES = ['low', 'medium', 'high'] as const

export type GroceryPriority = (typeof GROCERY_PRIORITIES)[number]

export interface GroceryItem {
  id: string
  name: string
  category: string
  quantity: number
  purchased: boolean
  priority: string
  updated_at: number
}

export interface CreateGroceryItemInput {
  name: string
  category: GroceryCategory
  quantity: number
  priority: GroceryPriority
}
