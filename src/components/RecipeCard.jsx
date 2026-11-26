import { useState } from 'react'
import { Link } from 'react-router'
import { FaClock, FaUsers } from 'react-icons/fa'
import FavoriteButton from './FavoriteButton'

const MAX_CHARS = 90

const RecipeCard = ({ recipe, onFavoriteChange }) => {
  const [expanded, setExpanded] = useState(false)
  const isLong = recipe.description.length > MAX_CHARS
  const text = isLong && !expanded ? `${recipe.description.slice(0, MAX_CHARS).trimEnd()}...` : recipe.description

  return (
    <article className="bg-white rounded-2xl shadow p-5 flex flex-col">
      <div className="flex justify-between items-start gap-2">
        <div>
          <p className="text-sm text-emerald-800 font-medium">
            {recipe.category} · {recipe.difficulty}
          </p>
          <h3 className="text-xl font-bold">{recipe.title}</h3>
        </div>
        <FavoriteButton recipe={recipe} onChange={onFavoriteChange} />
      </div>
      <p className="mt-3 text-stone-600">{text}</p>
      {isLong && (
        <button onClick={() => setExpanded(!expanded)} className="self-start text-emerald-800 font-semibold mt-1">
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}
      <div className="flex items-center gap-4 text-sm text-stone-500 mt-4">
        <span className="flex items-center gap-1"><FaClock aria-hidden="true" /> {recipe.prepTime} min</span>
        <span className="flex items-center gap-1"><FaUsers aria-hidden="true" /> {recipe.servings} porciones</span>
      </div>
      <Link to={`/recipes/${recipe.id}`} className="mt-4 text-center bg-yellow-400 text-emerald-950 font-semibold rounded-lg py-2 hover:bg-yellow-300">
        Ver receta
      </Link>
    </article>
  )
}

export default RecipeCard
