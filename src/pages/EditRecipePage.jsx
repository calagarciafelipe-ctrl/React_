import { useLoaderData, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import RecipeForm from '../components/RecipeForm'
import { updateRecipe } from '../services/recipesApi'

const EditRecipePage = () => {
  const recipe = useLoaderData()
  const navigate = useNavigate()

  const handleSave = async (payload) => {
    await updateRecipe(recipe.id, payload)
    toast.success('Receta actualizada')
    navigate(`/recipes/${recipe.id}`)
  }

  return (
    <>
      <title>{`Editar ${recipe.title} | Sazón Tolima`}</title>
      <RecipeForm heading="Editar receta" recipe={recipe} onSave={handleSave} />
    </>
  )
}

export default EditRecipePage
