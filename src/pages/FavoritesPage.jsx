import { Link } from 'react-router'
import RecipeCard from '../components/RecipeCard'
import Spinner from '../components/Spinner'
import StatusMessage from '../components/StatusMessage'
import useAsync from '../hooks/useAsync'
import { getRecipes } from '../services/recipesApi'

const FavoritesPage = () => {
  const { data: recipes, setData, loading, error } = useAsync(getRecipes)

  const updateFavorite = (id, favorite) =>
    setData((list) => list.map((r) => (r.id === id ? { ...r, favorite } : r)))

  const favorites = recipes ? recipes.filter((r) => r.favorite) : []

  return (
    <>
      <title>Favoritas | Sazón Tolima</title>
      <h1 className="text-3xl font-bold mb-6">Recetas favoritas</h1>
      {loading && <Spinner />}
      {error && <StatusMessage>No pudimos cargar tus favoritas.</StatusMessage>}
      {recipes && favorites.length === 0 && (
        <p className="py-10 text-center">
          Aún no tienes favoritas. <Link to="/recipes" className="underline font-semibold">Explora las recetas</Link> y toca el corazón.
        </p>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {favorites.map((r) => <RecipeCard key={r.id} recipe={r} onFavoriteChange={updateFavorite} />)}
      </div>
    </>
  )
}

export default FavoritesPage
