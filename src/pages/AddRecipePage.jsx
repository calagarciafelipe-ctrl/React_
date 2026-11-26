import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import RecipeForm from '../components/RecipeForm'
import { createRecipe } from '../services/recipesApi'

const AddRecipePage = () => {
  const navigate = useNavigate()

  // Espera la respuesta del servidor antes de avisar y navegar
  const handleSave = async (payload) => {
    const created = await createRecipe(payload)
    toast.success('Receta publicada')
    navigate(`/recipes/${created.id}`)
  }

  return (
    <>
      <title>Publicar receta | Sazón Tolima</title>
      <RecipeForm heading="Publicar una receta" onSave={handleSave} />
    </>
  )
}

export default AddRecipePage
