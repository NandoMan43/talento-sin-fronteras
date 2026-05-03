import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-indigo-50 text-indigo-700'
      : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-700'
  }`

export default function Navbar() {
  const { usuario, cerrarSesion, estaAutenticado } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/portfolio"
          className="group flex items-center gap-2 text-lg font-bold tracking-tight text-indigo-700 transition hover:text-indigo-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-sm ring-1 ring-indigo-600/10 transition group-hover:bg-indigo-700">
            TS
          </span>
          <span className="hidden sm:inline">Talento Sin Fronteras</span>
        </Link>

        <nav className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
          <NavLink to="/portfolio" className={navLinkClass}>
            Portafolio
          </NavLink>
          {estaAutenticado ? (
            <>
              <NavLink to="/portfolio/nuevo" className={navLinkClass}>
                Nuevo proyecto
              </NavLink>
              <span className="hidden max-w-[140px] truncate text-sm text-slate-500 md:inline">
                <span className="font-medium text-slate-700">{usuario?.nombre}</span>
              </span>
              <button
                type="button"
                onClick={cerrarSesion}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass}>
                Iniciar sesión
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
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
