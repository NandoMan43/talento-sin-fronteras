const path = require('path')
const { Project, User } = require('../models')

const incluirCreador = {
  model: User,
  as: 'creador',
  attributes: ['id', 'nombre', 'email', 'rol'],
}

/**
 * GET /api/portfolio — lista pública de proyectos con creador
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
 * GET /api/portfolio/:id — detalle público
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
 * POST /api/portfolio — creación (JWT + multipart)
 */
const crear = async (req, res) => {
  try {
    const { titulo, descripcion, categoria } = req.body

    if (!titulo) {
      return res.status(400).json({ mensaje: 'El título es obligatorio' })
    }

    if (!categoria) {
      return res.status(400).json({ mensaje: 'La categoría es obligatoria' })
    }

    const categoriasValidas = ['diseño', 'desarrollo', 'musica', 'arte', 'otro']
    if (!categoriasValidas.includes(categoria)) {
      return res.status(400).json({ mensaje: 'Categoría no válida' })
    }

    let imagenUrl = null
    if (req.file) {
      // Ruta relativa servida por express.static (ej. /uploads/nombre.png)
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
