const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const BCRYPT_ROUNDS = 10

/**
 * Genera un hash bcrypt de la contraseña en texto plano.
 * @param {string} password - Contraseña sin cifrar
 * @returns {Promise<string>} Hash bcrypt
 */
async function hashearPassword(password) {
  return bcrypt.hash(password, BCRYPT_ROUNDS)
}

/**
 * Compara una contraseña en texto plano con un hash bcrypt.
 * @param {string} password - Contraseña en texto plano
 * @param {string} hash - Hash almacenado
 * @returns {Promise<boolean>}
 */
async function verificarPassword(password, hash) {
  return bcrypt.compare(password, hash)
}

/**
 * Genera un token JWT para un usuario.
 * @param {{ id: string }} usuario - Usuario con identificador
 * @returns {string} Token JWT
 */
function generarToken(usuario) {
  return jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })
}

/**
 * Decodifica y verifica un token JWT.
 * @param {string} token - Token JWT
 * @returns {Object} Payload decodificado
 */
function verificarToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET)
}

module.exports = {
  hashearPassword,
  verificarPassword,
  generarToken,
  verificarToken,
  BCRYPT_ROUNDS,
}
