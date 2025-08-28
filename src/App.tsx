import { useEffect, useMemo, useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { RecipeList } from './components/RecipeList'
import { Pagination } from './components/Pagination'
import { fetchRecipes } from './lib/api'
import type { PaginatedRecipes, Recipe } from './lib/types'

const CATEGORIES = ['South Indian','Rice','Kuzhambu','Rasam','Side','Breakfast','Street Food','Sweet','Snack','Dessert','Seafood','Pizza','Salad','Chicken','Pasta'] as const

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<PaginatedRecipes | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const pageSize = 8

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
  const res = await fetchRecipes({ q: query, page, limit: pageSize, category: category || undefined })
        if (!cancelled) setData(res)
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Failed to load recipes')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [query, page, category])

  const total = data?.total ?? 0
  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / pageSize)), [total])

  return (
    <div>
      <div className="">
        <SearchBar
          placeholder="Search recipes (e.g., pasta, chicken)"
          onSearch={(q) => { setPage(1); setQuery(q) }}
          initialValue={query}
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={()=>{ setCategory(''); setPage(1) }} className={`rounded-full border px-3 py-1 text-sm ${category===''? 'bg-primary-700 text-white border-primary-700':'border-slate-300 bg-white hover:bg-slate-50'}`}>All</button>
          {CATEGORIES.map(c => (
            <button key={c} onClick={()=>{ setCategory(c); setPage(1) }} className={`rounded-full border px-3 py-1 text-sm ${category===c? 'bg-primary-700 text-white border-primary-700':'border-slate-300 bg-white hover:bg-slate-50'}`}>{c}</button>
          ))}
        </div>

        {error && (
          <div className="mt-4 rounded border border-red-200 bg-red-50 p-3 text-red-800">{error}</div>
        )}

        <section className="mt-6 min-h-[200px]">
          {loading ? (
            <div className="py-12 text-center text-gray-600">Loading recipes…</div>
          ) : (
            <RecipeList recipes={(data?.items ?? []) as Recipe[]} />
          )}
        </section>

        <div className="mt-6">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  )
}
