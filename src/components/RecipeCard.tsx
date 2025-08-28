import { Link } from 'react-router-dom'
import type { Recipe } from '../lib/types'

type Props = {
  recipe: Recipe
}

export function RecipeCard({ recipe }: Props) {
  return (
  <Link to={`/recipe/${recipe.id}`} className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <img
          src={recipe.image || 'https://via.placeholder.com/600x350?text=Recipe'}
          alt={recipe.title}
      className="h-44 w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          loading="lazy"
          onError={(e) => { const t = e.target as HTMLImageElement; t.onerror = null; t.src = 'https://via.placeholder.com/600x350?text=Recipe' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        {recipe.isNew && (
          <span className="absolute left-2 top-2 rounded-full bg-primary-600 px-2 py-0.5 text-xs font-semibold text-white shadow">New</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="truncate text-lg font-semibold text-slate-900">{recipe.title}</h3>
        <p className="mt-1 inline-block rounded bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-800">{recipe.category}</p>
      </div>
    </Link>
  )
}
