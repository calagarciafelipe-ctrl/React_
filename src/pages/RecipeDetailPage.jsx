import { Link, useLoaderData, useNavigate, useRevalidator } from 'react-router'
import { toast } from 'react-toastify'
import FavoriteButton from '../components/FavoriteButton'
import { deleteRecipe } from '../services/recipesApi'

const RecipeDetailPage = () => {
  const recipe = useLoaderData()
  const navigate = useNavigate()
  const { revalidate } = useRevalidator()

  const handleDelete = async () => {
    if (!window.confirm(`¿Eliminar "${recipe.title}"? Esta acción no se puede deshacer.`)) return
    try {
      await deleteRecipe(recipe.id)
      toast.success('Receta eliminada')
      navigate('/recipes')
    } catch {
      toast.error('No se pudo eliminar la receta')
    }
  }

  return (
    <article className="bg-white rounded-2xl shadow p-6 md:p-10 max-w-3xl mx-auto">
      <title>{`${recipe.title} | Sazón Tolima`}</title>
      <meta name="description" content={recipe.description} />
      <Link to="/recipes" className="text-emerald-800 font-semibold">Volver al listado</Link>
      <div className="flex justify-between items-start mt-4">
        <div>
          <p className="text-emerald-800 font-medium">{recipe.category} · {recipe.difficulty}</p>
          <h1 className="text-4xl font-bold">{recipe.title}</h1>
        </div>
        <FavoriteButton recipe={recipe} onChange={revalidate} />
      </div>
      <p className="mt-4 text-lg">{recipe.description}</p>
      <p className="mt-2 text-stone-500">{recipe.prepTime} minutos · {recipe.servings} porciones</p>

      <h2 className="text-2xl font-bold mt-8 mb-2">Ingredientes</h2>
      <ul className="list-disc pl-6">
        {recipe.ingredients.map((i) => <li key={i.name}>{i.quantity} de {i.name}</li>)}
      </ul>

      <h2 className="text-2xl font-bold mt-8 mb-2">Preparación</h2>
      <ol className="list-decimal pl-6 grid gap-2">
        {recipe.steps.map((s) => <li key={s}>{s}</li>)}
      </ol>

      <div className="mt-8 bg-stone-100 rounded-xl p-4">
        <p className="font-semibold">Receta de {recipe.author.name}</p>
        {recipe.author.bio && <p>{recipe.author.bio}</p>}
        <p className="text-sm text-stone-500">{recipe.author.email}</p>
      </div>

      <div className="flex gap-3 mt-8">
        <Link to={`/edit-recipe/${recipe.id}`} className="bg-yellow-400 text-emerald-950 font-semibold rounded-lg px-5 py-2">Editar</Link>
        <button onClick={handleDelete} className="bg-red-700 text-white font-semibold rounded-lg px-5 py-2">Eliminar</button>
      </div>
    </article>
  )
}

export default RecipeDetailPage
