import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios.js'
import ProjectCard from '../components/ProjectCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Portfolio() {
  const { estaAutenticado } = useAuth()
  const [proyectos, setProyectos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelado = false
    async function cargar() {
      setCargando(true)
      setError('')
      try {
        const { data } = await api.get('/portfolio')
        if (!cancelado) setProyectos(data)
      } catch {
        if (!cancelado) setError('No se pudieron cargar los proyectos.')
      } finally {
        if (!cancelado) setCargando(false)
      }
    }
    cargar()
    return () => {
      cancelado = true
    }
  }, [])

  if (cargando) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
        <p className="text-sm font-medium text-slate-600">Cargando portafolio…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-4 text-center text-red-800 shadow-sm">
        {error}
      </div>
    )
  }

  return (
    <div className="space-y-12">
      {/* Hero — complementa la navbar ya global */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-white via-indigo-50/40 to-white px-6 py-12 shadow-sm sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-indigo-600/5 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Portafolio público</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Talento latinoamericano,{' '}
            <span className="text-indigo-700">sin fronteras</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Descubre proyectos de diseño, desarrollo, música y arte. Conecta con creadores y abre nuevas
            colaboraciones.
          </p>
          {!estaAutenticado && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
              >
                Crear cuenta
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                Ya tengo cuenta
              </Link>
            </div>
          )}
          {estaAutenticado && (
            <div className="mt-8">
              <Link
                to="/portfolio/nuevo"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
              >
                Publicar un proyecto
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Grid 3 columnas en desktop */}
      <section>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Proyectos destacados</h2>
            <p className="mt-1 text-sm text-slate-600">Explora el trabajo de la comunidad.</p>
          </div>
          <p className="text-sm font-medium text-slate-500">
            {proyectos.length} {proyectos.length === 1 ? 'proyecto' : 'proyectos'}
          </p>
        </div>

        {proyectos.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-indigo-200/80 bg-white px-8 py-16 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-800">Aún no hay proyectos</p>
            <p className="mt-2 max-w-md mx-auto text-slate-600">
              Sé el primero en publicar tu trabajo y dar visibilidad a tu talento.
            </p>
            {estaAutenticado && (
              <Link
                to="/portfolio/nuevo"
                className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Crear proyecto
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {proyectos.map((p) => (
              <ProjectCard key={p.id} proyecto={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
