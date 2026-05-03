const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

// Proyecto publicado en el portafolio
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
