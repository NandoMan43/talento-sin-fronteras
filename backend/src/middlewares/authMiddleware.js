const jwt = require('jsonwebtoken')
const { User } = require('../models')

/**
 * Verifica el JWT en Authorization: Bearer <token> y adjunta req.usuario
 */
const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ mensaje: 'Token no proporcionado' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const usuario = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password'] },
    })

    if (!usuario) {
      return res.status(401).json({ mensaje: 'Usuario no encontrado' })
    }

    req.usuario = usuario
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ mensaje: 'Token inválido o expirado' })
    }
    return res.status(500).json({ mensaje: 'Error al validar el token' })
  }
}

module.exports = authMiddleware
