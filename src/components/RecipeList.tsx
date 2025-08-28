import type { Recipe } from '../lib/types'
import { RecipeCard } from './RecipeCard'

type Props = {
  recipes: Recipe[]
}

export function RecipeList({ recipes }: Props) {
  if (!recipes.length) {
    return <div className="py-8 text-center text-gray-600">No recipes found.</div>
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </div>
  )
}
