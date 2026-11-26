import RecipeList from '../components/RecipeList'
import Spinner from '../components/Spinner'
import StatusMessage from '../components/StatusMessage'
import useAsync from '../hooks/useAsync'
import { getRecipes } from '../services/recipesApi'

const RecipesPage = () => {
  const { data: recipes, setData, loading, error } = useAsync(getRecipes)

  const updateFavorite = (id, favorite) =>
    setData((list) => list.map((r) => (r.id === id ? { ...r, favorite } : r)))

  return (
    <>
      <title>Recetas | Sazón Tolima</title>
      <h1 className="text-3xl font-bold mb-6">Todas las recetas</h1>
      {loading && <Spinner />}
      {error && <StatusMessage>No pudimos cargar las recetas. Revisa que la API esté encendida.</StatusMessage>}
      {recipes && <RecipeList recipes={recipes} onFavoriteChange={updateFavorite} />}
    </>
  )
}

export default RecipesPage
