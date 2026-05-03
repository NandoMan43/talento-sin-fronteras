import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-indigo-50'
  }`

export default function Navbar() {
  const { usuario, cerrarSesion, estaAutenticado } = useAuth()

  return (
    <header className="border-b border-indigo-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/portfolio" className="text-xl font-bold text-indigo-600">
          Talento Sin Fronteras
        </Link>
        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/portfolio" className={linkClass}>
            Portafolio
          </NavLink>
          {estaAutenticado ? (
            <>
              <NavLink to="/portfolio/nuevo" className={linkClass}>
                Nuevo proyecto
              </NavLink>
              <span className="hidden text-sm text-slate-600 sm:inline">
                Hola, <strong className="text-indigo-700">{usuario?.nombre}</strong>
              </span>
              <button
                type="button"
                onClick={cerrarSesion}
                className="rounded-md border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Iniciar sesión
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Registrarse
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
