import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchRecipeById } from '../lib/api'
import type { Recipe } from '../lib/types'
import { RecipeDetails } from '../components/RecipeDetails'

export function RecipeDetailsPage() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!id) return
      setLoading(true); setError(null)
      try {
        const r = await fetchRecipeById(id)
        if (!cancelled) setRecipe(r)
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? 'Failed to load recipe')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [id])

  return (
    <div>
      <header className="bg-white shadow">
        <div className="container-padded flex items-center justify-between py-6">
          <h1 className="text-2xl font-semibold">Recipe Details</h1>
          <Link to="/" className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-50">← Home</Link>
        </div>
      </header>

      <main className="container-padded py-6">
        {loading && <div>Loading…</div>}
        {error && <div className="rounded border border-red-200 bg-red-50 p-3 text-red-800">{error}</div>}
        {!loading && !error && recipe && <RecipeDetails recipe={recipe} />}
      </main>
    </div>
  )
}
