const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

/**
 * Modelo Sequelize de proyecto publicado en el portafolio.
 * @typedef {Object} ProjectAttributes
 * @property {string} id - UUID primario
 * @property {string} titulo - Título del proyecto
 * @property {string|null} descripcion - Descripción opcional
 * @property {'diseño'|'desarrollo'|'musica'|'arte'|'otro'} categoria - Categoría creativa
 * @property {string|null} imagen_url - Ruta relativa de imagen en /uploads
 * @property {string} userId - FK al creador (User)
 */

/** @type {import('sequelize').ModelCtor<import('sequelize').Model<ProjectAttributes>>} */
const Project = sequelize.define(
  'Project',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    categoria: {
      type: DataTypes.ENUM('diseño', 'desarrollo', 'musica', 'arte', 'otro'),
      allowNull: false,
    },
    imagen_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: 'projects',
    timestamps: true,
  },
)

module.exports = Project
