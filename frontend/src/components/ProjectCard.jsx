const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || ''

function urlImagen(ruta) {
  if (!ruta) return null
  if (ruta.startsWith('http')) return ruta
  return `${API_ORIGIN}${ruta}`
}

const etiquetaCategoria = {
  diseño: 'Diseño',
  desarrollo: 'Desarrollo',
  musica: 'Música',
  arte: 'Arte',
  otro: 'Otro',
}

export default function ProjectCard({ proyecto }) {
  const src = urlImagen(proyecto.imagen_url)
  const creadorNombre = proyecto.creador?.nombre || 'Creador'
  const catLabel = etiquetaCategoria[proyecto.categoria] || proyecto.categoria

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-indigo-50 to-slate-100">
        {src ? (
          <img
            src={src}
            alt={proyecto.titulo}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-indigo-300">
            <svg className="h-12 w-12 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs font-medium">Sin imagen</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-3 inline-flex w-fit rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
          {catLabel}
        </span>
        <h3 className="text-lg font-bold leading-snug text-slate-900">{proyecto.titulo}</h3>
        {proyecto.descripcion && (
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
            {proyecto.descripcion}
          </p>
        )}
        <p className="mt-4 text-sm text-slate-500">{creadorNombre}</p>
      </div>
    </article>
  )
}
