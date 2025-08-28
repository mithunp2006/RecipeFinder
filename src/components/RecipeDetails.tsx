import type { Recipe } from '../lib/types'

type Props = {
  recipe: Recipe
}

export function RecipeDetails({ recipe }: Props) {
  return (
    <article className="grid gap-6 md:grid-cols-2">
      <img src={recipe.image || 'https://via.placeholder.com/800x500?text=Recipe'} alt={recipe.title} className="h-72 w-full rounded object-cover" onError={(e)=>{ const t=e.target as HTMLImageElement; t.onerror=null; t.src='https://via.placeholder.com/800x500?text=Recipe'}} />
      <div>
        <h2 className="text-3xl font-bold">{recipe.title}</h2>
        <p className="mt-1 text-gray-600">Category: {recipe.category}</p>
        <section className="mt-4">
          <h3 className="text-xl font-semibold">Ingredients</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </section>
        <section className="mt-4">
          <h3 className="text-xl font-semibold">Instructions</h3>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{recipe.instructions}</p>
        </section>
      </div>
    </article>
  )
}
