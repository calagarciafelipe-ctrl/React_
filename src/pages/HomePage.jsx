import { Link } from 'react-router'
import Hero from '../components/Hero'
import Card from '../components/Card'
import RecipeCard from '../components/RecipeCard'
import Spinner from '../components/Spinner'
import StatusMessage from '../components/StatusMessage'
import useAsync from '../hooks/useAsync'
import { getLatestRecipes } from '../services/recipesApi'

const HomePage = () => {
  const { data: recipes, setData, loading, error } = useAsync(getLatestRecipes)

  const updateFavorite = (id, favorite) =>
    setData((list) => list.map((r) => (r.id === id ? { ...r, favorite } : r)))

  return (
    <>
      <title>Sazón Tolima | Inicio</title>
      <meta name="description" content="Recetario web con sabores del Tolima." />
      <Hero />
      <div className="grid gap-6 md:grid-cols-2 mb-10">
        <Card bg="bg-yellow-100">
          <h2 className="text-2xl font-bold mb-2">Para cocineros</h2>
          <p className="mb-4">Comparte tu receta con la comunidad.</p>
          <Link to="/add-recipe" className="font-semibold text-emerald-900 underline">Publicar una receta</Link>
        </Card>
        <Card bg="bg-emerald-100">
          <h2 className="text-2xl font-bold mb-2">Para curiosos</h2>
          <p className="mb-4">Busca por categoría y dificultad.</p>
          <Link to="/recipes" className="font-semibold text-emerald-900 underline">Explorar recetas</Link>
        </Card>
      </div>

      <h2 className="text-2xl font-bold mb-4">Recetas recientes</h2>
      {loading && <Spinner />}
      {error && <StatusMessage>No pudimos cargar las recetas. Revisa que la API esté encendida.</StatusMessage>}
      {recipes && (
        <div className="grid gap-6 md:grid-cols-3">
          {recipes.map((r) => <RecipeCard key={r.id} recipe={r} onFavoriteChange={updateFavorite} />)}
        </div>
      )}
      <div className="text-center mt-8">
        <Link to="/recipes" className="bg-emerald-800 text-white font-semibold rounded-lg px-5 py-2">Ver todas</Link>
      </div>
    </>
  )
}

export default HomePage
