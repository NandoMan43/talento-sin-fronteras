import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios.js'

const categorias = [
  { value: 'diseño', label: 'Diseño' },
  { value: 'desarrollo', label: 'Desarrollo' },
  { value: 'musica', label: 'Música' },
  { value: 'arte', label: 'Arte' },
  { value: 'otro', label: 'Otro' },
]

const inputClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

const selectClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

export default function CreateProject() {
  const navigate = useNavigate()
  const [titulo, setTitulo] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [categoria, setCategoria] = useState('diseño')
  const [imagen, setImagen] = useState(null)
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const manejarSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      const formData = new FormData()
      formData.append('titulo', titulo)
      formData.append('descripcion', descripcion)
      formData.append('categoria', categoria)
      if (imagen) {
        formData.append('imagen', imagen)
      }
      await api.post('/portfolio', formData)
      navigate('/portfolio')
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || 'No se pudo crear el proyecto'
      setError(mensaje)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-8 sm:py-12">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center sm:text-left">
          <Link
            to="/portfolio"
            className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            ← Volver al portafolio
          </Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Nuevo proyecto</h1>
          <p className="mt-2 text-slate-600">
            Completa los datos y, si quieres, añade una imagen representativa.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
          <form onSubmit={manejarSubmit} className="space-y-6">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {error}
              </div>
            )}
            <div>
              <label htmlFor="titulo" className="text-sm font-medium text-slate-700">
                Título
              </label>
              <input
                id="titulo"
                type="text"
                required
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ej. Identidad visual para festival"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="descripcion" className="text-sm font-medium text-slate-700">
                Descripción
              </label>
              <textarea
                id="descripcion"
                rows={4}
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Describe brevemente el proyecto, herramientas o tu rol."
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="categoria" className="text-sm font-medium text-slate-700">
                Categoría
              </label>
              <select
                id="categoria"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className={selectClass}
              >
                {categorias.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="imagen" className="text-sm font-medium text-slate-700">
                Imagen <span className="font-normal text-slate-500">(opcional)</span>
              </label>
              <input
                id="imagen"
                type="file"
                accept="image/*"
                onChange={(e) => setImagen(e.target.files?.[0] || null)}
                className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>
            <button
              type="submit"
              disabled={enviando}
              className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando ? 'Publicando…' : 'Publicar proyecto'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
