const { Project, User } = require('../models')
const { validarProyecto } = require('../validators/projectValidator')

const incluirCreador = {
  model: User,
  as: 'creador',
  attributes: ['id', 'nombre', 'email', 'rol'],
}

/**
 * Lista todos los proyectos del portafolio público con datos del creador.
 * @async
 * @function listar
 * @param {import('express').Request} _req
 * @param {import('express').Response} res - 200 con array de proyectos, o 500
 * @returns {Promise<void>}
 */
const listar = async (req, res) => {
  try {
    const proyectos = await Project.findAll({
      include: [incluirCreador],
      order: [['createdAt', 'DESC']],
    })

    return res.json(proyectos)
  } catch (error) {
    console.error('Error en listar portfolio:', error)
    return res.status(500).json({ mensaje: 'Error al obtener los proyectos' })
  }
}

/**
 * Obtiene el detalle de un proyecto por su identificador.
 * @async
 * @function obtenerPorId
 * @param {import('express').Request} req - Params: id (UUID)
 * @param {import('express').Response} res - 200 con proyecto, 404 si no existe, o 500
 * @returns {Promise<void>}
 */
const obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params

    const proyecto = await Project.findByPk(id, {
      include: [incluirCreador],
    })

    if (!proyecto) {
      return res.status(404).json({ mensaje: 'Proyecto no encontrado' })
    }

    return res.json(proyecto)
  } catch (error) {
    console.error('Error en obtenerPorId:', error)
    return res.status(500).json({ mensaje: 'Error al obtener el proyecto' })
  }
}

/**
 * Crea un nuevo proyecto asociado al usuario autenticado.
 * @async
 * @function crear
 * @param {import('express').Request} req - Body multipart: titulo, descripcion, categoria; req.file opcional
 * @param {import('express').Response} res - 201 con proyecto creado, o 400/401/500
 * @returns {Promise<void>}
 */
const crear = async (req, res) => {
  try {
    const { titulo, descripcion, categoria } = req.body

    const validacion = validarProyecto({ titulo, descripcion, categoria })
    if (!validacion.valido) {
      return res.status(400).json({ mensaje: validacion.mensaje })
    }

    let imagenUrl = null
    if (req.file) {
      imagenUrl = `/uploads/${req.file.filename}`
    }

    const proyecto = await Project.create({
      titulo,
      descripcion: descripcion || null,
      categoria,
      imagen_url: imagenUrl,
      userId: req.usuario.id,
    })

    const creado = await Project.findByPk(proyecto.id, {
      include: [incluirCreador],
    })

    return res.status(201).json(creado)
  } catch (error) {
    console.error('Error en crear proyecto:', error)
    return res.status(500).json({ mensaje: 'Error al crear el proyecto' })
  }
}

module.exports = { listar, obtenerPorId, crear }
