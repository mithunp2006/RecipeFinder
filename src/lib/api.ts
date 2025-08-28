import type { PaginatedRecipes, Recipe } from './types'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000'
const CDN_BASE = import.meta.env.VITE_CDN_BASE_URL || ''

function resolveImage(r: Recipe): Recipe {
  const copy = { ...r }
  if (!copy.image && copy.imagePath && CDN_BASE) {
    copy.image = `${CDN_BASE.replace(/\/$/, '')}/${copy.imagePath.replace(/^\//, '')}`
  }
  // Mark new if recently added (example heuristic)
  if (copy.id >= 40 && copy.isNew === undefined) copy.isNew = true
  return copy
}

type FetchRecipesParams = {
  q?: string
  page?: number
  limit?: number
  category?: string
}

export async function fetchRecipes({ q = '', page = 1, limit = 8, category }: FetchRecipesParams): Promise<PaginatedRecipes> {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (category) params.set('category', category)
  params.set('_page', String(page))
  params.set('_limit', String(limit))
  // Sort by id to keep stable order
  params.set('_sort', 'id')
  params.set('_order', 'asc')

  const res = await fetch(`${API_URL}/recipes?${params.toString()}`)
  if (!res.ok) {
    throw new Error(`API error ${res.status}`)
  }
  const raw: Recipe[] = await res.json()
  const items = raw.map(resolveImage)
  const total = Number(res.headers.get('X-Total-Count') ?? items.length)
  return { items, total }
}

export async function fetchRecipeById(id: string | number): Promise<Recipe> {
  const res = await fetch(`${API_URL}/recipes/${id}`)
  if (!res.ok) {
    if (res.status === 404) throw new Error('Recipe not found')
    throw new Error(`API error ${res.status}`)
  }
  const r: Recipe = await res.json()
  return resolveImage(r)
}
