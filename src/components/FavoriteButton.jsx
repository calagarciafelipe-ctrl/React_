import { useOptimistic } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { setFavorite } from '../services/recipesApi'

// El corazón cambia al instante; si el PATCH falla, vuelve solo al valor real
const FavoriteButton = ({ recipe, onChange }) => {
  const [isFavorite, setOptimisticFavorite] = useOptimistic(recipe.favorite)

  const toggle = async () => {
    const next = !isFavorite
    setOptimisticFavorite(next)
    try {
      await setFavorite(recipe.id, next)
      onChange(recipe.id, next)
    } catch {
      toast.error('No se pudo actualizar la favorita')
    }
  }

  return (
    <form action={toggle}>
      <button
        type="submit"
        aria-label={isFavorite ? 'Quitar de favoritas' : 'Marcar como favorita'}
        aria-pressed={isFavorite}
        className="text-2xl text-red-600"
      >
        {isFavorite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </form>
  )
}

export default FavoriteButton
