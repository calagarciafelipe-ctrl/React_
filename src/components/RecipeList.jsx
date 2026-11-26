import { useState } from 'react'
import RecipeCard from './RecipeCard'

const CATEGORIES = ['Desayuno', 'Almuerzo', 'Cena', 'Postre', 'Bebida']
const DIFFICULTIES = ['Fácil', 'Media', 'Difícil']
const PER_PAGE = 6

const RecipeList = ({ recipes, onFavoriteChange }) => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [difficulty, setDifficulty] = useState('Todas')
  const [page, setPage] = useState(1)

  // Estado derivado: la lista filtrada se calcula en cada render
  const text = search.trim().toLowerCase()
  const filtered = recipes.filter(
    (r) =>
      r.title.toLowerCase().includes(text) &&
      (category === 'Todas' || r.category === category) &&
      (difficulty === 'Todas' || r.difficulty === difficulty)
  )
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

  const onFilter = (setter) => (e) => {
    setter(e.target.value)
    setPage(1)
  }

  const clearFilters = () => {
    setSearch('')
    setCategory('Todas')
    setDifficulty('Todas')
    setPage(1)
  }

  const field = 'border border-stone-300 rounded-lg py-2 px-3 bg-white'

  return (
    <section>
      <div className="grid gap-3 md:grid-cols-4 mb-6">
        <input type="search" aria-label="Buscar receta" placeholder="Buscar por nombre..." className={field} value={search} onChange={onFilter(setSearch)} />
        <select aria-label="Categoría" className={field} value={category} onChange={onFilter(setCategory)}>
          <option value="Todas">Todas las categorías</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select aria-label="Dificultad" className={field} value={difficulty} onChange={onFilter(setDifficulty)}>
          <option value="Todas">Todas las dificultades</option>
          {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <button onClick={clearFilters} className={field}>Limpiar filtros</button>
      </div>

      <p className="mb-4 text-stone-600">{filtered.length} de {recipes.length} recetas</p>

      {filtered.length === 0 ? (
        <p className="py-10 text-center">No hay recetas con esos filtros. Prueba con otra búsqueda o limpia los filtros.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((r) => <RecipeCard key={r.id} recipe={r} onFavoriteChange={onFavoriteChange} />)}
        </div>
      )}

      <div className="flex items-center justify-center gap-4 mt-8">
        <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="border rounded-lg px-4 py-2 disabled:opacity-40">Anterior</button>
        <span>Página {currentPage} de {totalPages}</span>
        <button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} className="border rounded-lg px-4 py-2 disabled:opacity-40">Siguiente</button>
      </div>
    </section>
  )
}

export default RecipeList
