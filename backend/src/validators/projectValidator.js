const CATEGORIAS_VALIDAS = ['diseño', 'desarrollo', 'musica', 'arte', 'otro']

/**
 * Valida los campos de un proyecto antes de persistirlo.
 * @param {Object} datos - Datos del proyecto
 * @param {string} [datos.titulo] - Título del proyecto
 * @param {string|null|undefined} [datos.descripcion] - Descripción opcional
 * @param {string} [datos.categoria] - Categoría del proyecto
 * @returns {{ valido: boolean, mensaje?: string }}
 */
function validarProyecto(datos = {}) {
  const { titulo, descripcion, categoria } = datos

  if (!titulo || (typeof titulo === 'string' && !titulo.trim())) {
    return { valido: false, mensaje: 'El título es obligatorio' }
  }

  if (!categoria) {
    return { valido: false, mensaje: 'La categoría es obligatoria' }
  }

  if (!CATEGORIAS_VALIDAS.includes(categoria)) {
    return { valido: false, mensaje: 'Categoría no válida' }
  }

  if (descripcion !== null && descripcion !== undefined && typeof descripcion !== 'string') {
    return { valido: false, mensaje: 'La descripción debe ser texto' }
  }

  return { valido: true }
}

/**
 * Construye un objeto de proyecto con campos válidos (sin persistir).
 * @param {Object} datos - Datos del proyecto
 * @returns {Object}
 */
function crearObjetoProyecto(datos) {
  const validacion = validarProyecto(datos)
  if (!validacion.valido) {
    const error = new Error(validacion.mensaje)
    error.name = 'ValidationError'
    throw error
  }

  return {
    titulo: datos.titulo.trim(),
    descripcion: datos.descripcion ?? null,
    categoria: datos.categoria,
    imagen_url: datos.imagen_url ?? null,
    userId: datos.userId ?? null,
  }
}

module.exports = {
  CATEGORIAS_VALIDAS,
  validarProyecto,
  crearObjetoProyecto,
}
