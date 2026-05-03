import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Portfolio() {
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
      <div className="flex justify-center py-16">
        <p className="text-indigo-600">Cargando portafolio...</p>
      </div>
    )
  }

  if (error) {
    return <div className="rounded-md bg-red-50 px-4 py-3 text-red-700">{error}</div>
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-indigo-900">Portafolio público</h1>
        <p className="mt-2 text-slate-600">
          Explora proyectos de creadores, artistas y makers latinoamericanos.
        </p>
      </div>
      {proyectos.length === 0 ? (
        <p className="rounded-xl border border-dashed border-indigo-200 bg-white p-8 text-center text-slate-600">
          Aún no hay proyectos publicados. ¡Sé el primero en crear uno!
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <ProjectCard key={p.id} proyecto={p} />
          ))}
        </div>
      )}
    </div>
  )
}
