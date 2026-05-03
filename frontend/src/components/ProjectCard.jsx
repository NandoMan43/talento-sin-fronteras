const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || ''

function urlImagen(ruta) {
  if (!ruta) return null
  if (ruta.startsWith('http')) return ruta
  return `${API_ORIGIN}${ruta}`
}

export default function ProjectCard({ proyecto }) {
  const src = urlImagen(proyecto.imagen_url)
  const creadorNombre = proyecto.creador?.nombre || 'Creador'

  return (
    <article className="overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-md transition hover:shadow-lg">
      <div className="aspect-video w-full bg-indigo-50">
        {src ? (
          <img src={src} alt={proyecto.titulo} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-indigo-300">
            <span className="text-sm">Sin imagen</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          {proyecto.categoria}
        </p>
        <h3 className="text-lg font-semibold text-slate-900">{proyecto.titulo}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{proyecto.descripcion}</p>
        <p className="mt-3 text-sm text-indigo-700">
          Por <span className="font-medium">{creadorNombre}</span>
        </p>
      </div>
    </article>
  )
}
