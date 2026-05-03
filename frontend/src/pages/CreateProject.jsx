import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios.js'

const categorias = [
  { value: 'diseño', label: 'Diseño' },
  { value: 'desarrollo', label: 'Desarrollo' },
  { value: 'musica', label: 'Música' },
  { value: 'arte', label: 'Arte' },
  { value: 'otro', label: 'Otro' },
]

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
    <div className="mx-auto max-w-lg">
      <div className="rounded-2xl border border-indigo-100 bg-white p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-indigo-900">Nuevo proyecto</h1>
        <p className="mt-2 text-sm text-slate-600">
          Completa los datos y opcionalmente sube una imagen representativa.
        </p>
        <form onSubmit={manejarSubmit} className="mt-8 space-y-5">
          {error && (
            <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
          )}
          <div>
            <label htmlFor="titulo" className="block text-sm font-medium text-slate-700">
              Título
            </label>
            <input
              id="titulo"
              type="text"
              required
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="descripcion" className="block text-sm font-medium text-slate-700">
              Descripción
            </label>
            <textarea
              id="descripcion"
              rows={4}
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="categoria" className="block text-sm font-medium text-slate-700">
              Categoría
            </label>
            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {categorias.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="imagen" className="block text-sm font-medium text-slate-700">
              Imagen (opcional)
            </label>
            <input
              id="imagen"
              type="file"
              accept="image/*"
              onChange={(e) => setImagen(e.target.files?.[0] || null)}
              className="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
            />
          </div>
          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white shadow hover:bg-indigo-700 disabled:opacity-60"
          >
            {enviando ? 'Publicando...' : 'Publicar proyecto'}
          </button>
        </form>
      </div>
    </div>
  )
}
