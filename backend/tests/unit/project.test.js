const {
  validarProyecto,
  crearObjetoProyecto,
  CATEGORIAS_VALIDAS,
} = require('../../src/validators/projectValidator')

describe('Proyecto — validación', () => {
  const datosValidos = {
    titulo: 'App colaborativa',
    categoria: 'desarrollo',
    descripcion: 'Proyecto con React y Node',
    userId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  }

  test('crear objeto proyecto con campos válidos no lanza error', () => {
    expect(() => crearObjetoProyecto(datosValidos)).not.toThrow()
    const proyecto = crearObjetoProyecto(datosValidos)
    expect(proyecto.titulo).toBe(datosValidos.titulo)
    expect(proyecto.categoria).toBe(datosValidos.categoria)
    expect(proyecto.descripcion).toBe(datosValidos.descripcion)
  })

  test('categoria inválida es rechazada por la validación', () => {
    const resultado = validarProyecto({
      titulo: 'Test',
      categoria: 'categoria-inexistente',
    })
    expect(resultado.valido).toBe(false)
    expect(resultado.mensaje).toMatch(/categoría/i)
    expect(CATEGORIAS_VALIDAS).not.toContain('categoria-inexistente')
  })

  test('titulo vacío es rechazado por la validación', () => {
    const vacio = validarProyecto({ titulo: '', categoria: 'arte' })
    const espacios = validarProyecto({ titulo: '   ', categoria: 'arte' })
    const ausente = validarProyecto({ categoria: 'arte' })

    expect(vacio.valido).toBe(false)
    expect(espacios.valido).toBe(false)
    expect(ausente.valido).toBe(false)
  })

  test('descripcion puede ser null o undefined sin error', () => {
    const conNull = validarProyecto({
      titulo: 'Sin descripción',
      categoria: 'musica',
      descripcion: null,
    })
    const conUndefined = validarProyecto({
      titulo: 'Sin descripción',
      categoria: 'musica',
    })

    expect(conNull.valido).toBe(true)
    expect(conUndefined.valido).toBe(true)

    const objNull = crearObjetoProyecto({
      titulo: 'Proyecto',
      categoria: 'otro',
      descripcion: null,
    })
    const objUndefined = crearObjetoProyecto({
      titulo: 'Proyecto',
      categoria: 'otro',
    })

    expect(objNull.descripcion).toBeNull()
    expect(objUndefined.descripcion).toBeNull()
  })

  test('categoria ausente es rechazada por la validación', () => {
    const resultado = validarProyecto({ titulo: 'Sin categoría' })
    expect(resultado.valido).toBe(false)
    expect(resultado.mensaje).toMatch(/categoría/i)
  })

  test('crearObjetoProyecto con datos inválidos lanza error', () => {
    expect(() => crearObjetoProyecto({ titulo: '', categoria: 'arte' })).toThrow()
  })
})
