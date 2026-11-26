import { getRecipe } from '../services/recipesApi'

export const recipeLoader = ({ params }) => getRecipe(params.id)
