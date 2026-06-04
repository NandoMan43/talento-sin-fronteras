require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./config/swagger')
const authRoutes = require('./routes/authRoutes')
const portfolioRoutes = require('./routes/portfolioRoutes')

/**
 * Crea y configura la aplicación Express sin iniciar el servidor HTTP.
 * @returns {import('express').Express}
 */
function createApp() {
  const app = express()

  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'
  app.use(
    cors({
      origin: corsOrigin,
      credentials: true,
    }),
  )

  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))

  const uploadsPath = path.join(__dirname, '..', 'uploads')
  app.use('/uploads', express.static(uploadsPath))

  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
  app.get('/api/docs.json', (_req, res) => {
    res.json(swaggerSpec)
  })

  app.use('/api/auth', authRoutes)
  app.use('/api/portfolio', portfolioRoutes)

  app.get('/api/health', (_req, res) => {
    res.json({ estado: 'ok' })
  })

  return app
}

module.exports = createApp
