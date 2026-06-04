const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

/**
 * Modelo Sequelize de usuario de la plataforma (creador o empresa).
 * @typedef {Object} UserAttributes
 * @property {string} id - UUID primario
 * @property {string} nombre - Nombre visible del usuario
 * @property {string} email - Correo único
 * @property {string} password - Hash bcrypt (nunca se expone en API)
 * @property {'creador'|'empresa'} rol - Tipo de cuenta
 */

/** @type {import('sequelize').ModelCtor<import('sequelize').Model<UserAttributes>>} */
const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    rol: {
      type: DataTypes.ENUM('creador', 'empresa'),
      allowNull: false,
      defaultValue: 'creador',
    },
  },
  {
    tableName: 'users',
    timestamps: true,
  },
)

module.exports = User
