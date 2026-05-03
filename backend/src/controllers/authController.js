const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { User } = require('../models')

const generarToken = (usuario) => {
  return jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

const usuarioSinPassword = (usuario) => {
  const u = usuario.toJSON ? usuario.toJSON() : { ...usuario }
  delete u.password
  return u
}

/**
 * POST /api/auth/register
 */
const register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body

    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Nombre, email y contraseña son obligatorios' })
    }

    const existente = await User.findOne({ where: { email } })
    if (existente) {
      return res.status(409).json({ mensaje: 'El correo ya está registrado' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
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
 * POST /api/auth/login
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

    const coincide = await bcrypt.compare(password, usuario.password)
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
 * GET /api/auth/me (requiere JWT)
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
