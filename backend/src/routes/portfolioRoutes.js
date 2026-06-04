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

/**
 * @swagger
 * /api/portfolio:
 *   get:
 *     summary: Listar todos los proyectos del portafolio
 *     tags: [Portafolio]
 *     responses:
 *       200:
 *         description: Lista de proyectos con datos del creador
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Proyecto'
 *             example:
 *               - id: a1b2c3d4-e5f6-7890-abcd-ef1234567890
 *                 titulo: Identidad visual festival
 *                 descripcion: Branding completo
 *                 categoria: diseño
 *                 imagen_url: /uploads/123.png
 *                 creador:
 *                   nombre: María García
 *                   email: maria@ejemplo.com
 *                   rol: creador
 */
router.get('/', listar)

/**
 * @swagger
 * /api/portfolio/{id}:
 *   get:
 *     summary: Obtener detalle de un proyecto
 *     tags: [Portafolio]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: ID del proyecto
 *     responses:
 *       200:
 *         description: Detalle del proyecto
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Proyecto'
 *       404:
 *         description: Proyecto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', obtenerPorId)

/**
 * @swagger
 * /api/portfolio:
 *   post:
 *     summary: Crear un nuevo proyecto (requiere autenticación)
 *     tags: [Portafolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/CreateProyectoRequest'
 *     responses:
 *       201:
 *         description: Proyecto creado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Proyecto'
 *       400:
 *         description: Datos inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: No autenticado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               mensaje: Token no proporcionado
 */
router.post('/', authMiddleware, upload.single('imagen'), crear)

module.exports = router
