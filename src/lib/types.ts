export type Recipe = {
  id: number
  title: string
  image?: string
  imagePath?: string
  category: string
  ingredients: string[]
  instructions: string
  isNew?: boolean
}

export type PaginatedRecipes = {
  items: Recipe[]
  total: number
}
