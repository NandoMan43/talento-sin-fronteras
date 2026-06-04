const { User } = require('../models')
const { hashearPassword, verificarPassword, generarToken } = require('../utils/authUtils')

/**
 * Elimina la contraseña del objeto usuario antes de enviarlo al cliente.
 * @param {import('../models/User')} usuario - Instancia o objeto de usuario
 * @returns {Object} Usuario sin campo password
 */
const usuarioSinPassword = (usuario) => {
  const u = usuario.toJSON ? usuario.toJSON() : { ...usuario }
  delete u.password
  return u
}

/**
 * Registra un nuevo usuario en la plataforma.
 * @async
 * @function register
 * @param {import('express').Request} req - Body: nombre, email, password, rol (opcional)
 * @param {import('express').Response} res - 201 con token y usuario, o 400/409/500
 * @returns {Promise<void>}
 */
const register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Nombre, email y contraseña son obligatorios' })
    }

    const existente = await User.findOne({ where: { email } })
    if (existente) {
      return res.status(400).json({ mensaje: 'El correo ya está registrado' })
    }

    const passwordHash = await hashearPassword(password)
    const rolValido = rol === 'empresa' ? 'empresa' : 'creador'

    const usuario = await User.create({
      nombre,
      email,
      password: passwordHash,
      rol: rolValido,
    })

    const token = generarToken(usuario)

    return res.status(201).json({
      token,
      usuario: usuarioSinPassword(usuario),
    })
  } catch (error) {
    console.error('Error en register:', error)
    return res.status(500).json({ mensaje: 'Error al registrar el usuario' })
  }
}

/**
 * Inicia sesión con email y contraseña.
 * @async
 * @function login
 * @param {import('express').Request} req - Body: email, password
 * @param {import('express').Response} res - 200 con token y usuario, o 400/401/500
 * @returns {Promise<void>}
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Email y contraseña son obligatorios' })
    }

    const usuario = await User.findOne({ where: { email } })
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas' })
    }

    const coincide = await verificarPassword(password, usuario.password)
    if (!coincide) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas' })
    }

    const token = generarToken(usuario)

    return res.json({
      token,
      usuario: usuarioSinPassword(usuario),
    })
  } catch (error) {
    console.error('Error en login:', error)
    return res.status(500).json({ mensaje: 'Error al iniciar sesión' })
  }
}

/**
 * Devuelve el perfil del usuario autenticado (requiere JWT previo en middleware).
 * @async
 * @function me
 * @param {import('express').Request} req - req.usuario adjunto por authMiddleware
 * @param {import('express').Response} res - 200 con usuario, o 500
 * @returns {Promise<void>}
 */
const me = async (req, res) => {
  try {
    return res.json({ usuario: usuarioSinPassword(req.usuario) })
  } catch (error) {
    console.error('Error en me:', error)
    return res.status(500).json({ mensaje: 'Error al obtener el perfil' })
  }
}

module.exports = { register, login, me }
