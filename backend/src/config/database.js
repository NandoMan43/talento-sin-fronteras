const { Sequelize } = require('sequelize')
require('dotenv').config()

const puertoDb = parseInt(process.env.DB_PORT, 10) || 5432

// Instancia única de Sequelize para toda la aplicación
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: puertoDb,
    dialect: 'postgres',
    logging: false,
  },
)

module.exports = sequelize
