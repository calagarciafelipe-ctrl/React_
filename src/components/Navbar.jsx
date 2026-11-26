import { NavLink, Link } from 'react-router'
import { FaLeaf } from 'react-icons/fa'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/recipes', label: 'Recetas' },
  { to: '/favorites', label: 'Favoritas' },
  { to: '/add-recipe', label: 'Publicar' },
]

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg font-medium ${isActive ? 'bg-yellow-400 text-emerald-950' : 'text-emerald-50 hover:bg-emerald-800'}`

const Navbar = () => (
  <header className="bg-emerald-900">
    <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-yellow-300">
        <FaLeaf aria-hidden="true" /> Sazón Tolima
      </Link>
      <div className="flex flex-wrap gap-1">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  </header>
)

export default Navbar
