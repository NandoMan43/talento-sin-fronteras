require('dotenv').config()
const createApp = require('./createApp')
const sequelize = require('./config/database')
// Registra modelos y asociaciones antes de sync
require('./models')

const app = createApp()
const PORT = process.env.PORT || 3000

/**
 * Conecta a PostgreSQL, sincroniza modelos e inicia el servidor HTTP.
 * @returns {Promise<void>}
 */
const iniciar = async () => {
  try {
    await sequelize.authenticate()
    console.log('Conexión a PostgreSQL establecida correctamente.')

    await sequelize.sync({ alter: true })
    console.log('Modelos sincronizados (alter: true).')

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`)
      console.log(`Documentación Swagger: http://localhost:${PORT}/api/docs`)
    })
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error)
    process.exit(1)
  }
}

if (require.main === module) {
  iniciar()
}

module.exports = app
