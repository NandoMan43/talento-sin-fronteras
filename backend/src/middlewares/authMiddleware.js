const { verificarToken } = require('../utils/authUtils')
const { User } = require('../models')

/**
 * Middleware que verifica el JWT en el header Authorization y adjunta el usuario a req.usuario.
 * @async
 * @function authMiddleware
 * @param {import('express').Request} req - Debe incluir header `Authorization: Bearer <token>`
 * @param {import('express').Response} res - 401 si el token falta, es inválido o el usuario no existe
 * @param {import('express').NextFunction} next
 * @returns {Promise<void>}
 */
const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ mensaje: 'Token no proporcionado' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = verificarToken(token)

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
