require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const sequelize = require('./config/database')
// Registra modelos y asociaciones antes de sync
require('./models')
const authRoutes = require('./routes/authRoutes')
const portfolioRoutes = require('./routes/portfolioRoutes')

const app = express()
const PORT = process.env.PORT || 3000

// Permite peticiones desde el frontend de Vite (puerto 5173)
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const uploadsPath = path.join(__dirname, '..', 'uploads')
app.use('/uploads', express.static(uploadsPath))

app.use('/api/auth', authRoutes)
app.use('/api/portfolio', portfolioRoutes)

app.get('/api/health', (_req, res) => {
  res.json({ estado: 'ok' })
})

const iniciar = async () => {
  try {
    await sequelize.authenticate()
    console.log('Conexión a PostgreSQL establecida correctamente.')

    await sequelize.sync({ alter: true })
    console.log('Modelos sincronizados (alter: true).')

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error)
    process.exit(1)
  }
}

iniciar()
