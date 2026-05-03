const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const { listar, obtenerPorId, crear } = require('../controllers/portfolioController')
const authMiddleware = require('../middlewares/authMiddleware')

const router = express.Router()

const uploadsDir = path.join(__dirname, '..', '..', 'uploads')

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (_req, file, cb) => {
    const unico = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`
    cb(null, unico)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
})

router.get('/', listar)
router.get('/:id', obtenerPorId)
router.post('/', authMiddleware, upload.single('imagen'), crear)

module.exports = router
