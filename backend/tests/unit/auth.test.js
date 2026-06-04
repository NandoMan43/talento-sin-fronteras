const jwt = require('jsonwebtoken')
const {
  hashearPassword,
  verificarPassword,
  generarToken,
  verificarToken,
} = require('../../src/utils/authUtils')

describe('Autenticación — bcrypt y JWT', () => {
  const passwordPlano = 'MiPasswordSegura123'
  const userId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'

  test('hashear contraseña con bcrypt devuelve hash distinto al original', async () => {
    const hash = await hashearPassword(passwordPlano)
    expect(hash).toBeDefined()
    expect(typeof hash).toBe('string')
    expect(hash).not.toBe(passwordPlano)
    expect(hash.length).toBeGreaterThan(20)
  })

  test('verificar contraseña correcta devuelve true', async () => {
    const hash = await hashearPassword(passwordPlano)
    const resultado = await verificarPassword(passwordPlano, hash)
    expect(resultado).toBe(true)
  })

  test('verificar contraseña incorrecta devuelve false', async () => {
    const hash = await hashearPassword(passwordPlano)
    const resultado = await verificarPassword('OtraPassword', hash)
    expect(resultado).toBe(false)
  })

  test('generar token JWT devuelve string con 3 partes separadas por punto', () => {
    const token = generarToken({ id: userId })
    expect(typeof token).toBe('string')
    const partes = token.split('.')
    expect(partes).toHaveLength(3)
    partes.forEach((parte) => expect(parte.length).toBeGreaterThan(0))
  })

  test('token JWT contiene el userId correcto al decodificarlo', () => {
    const token = generarToken({ id: userId })
    const decoded = verificarToken(token)
    expect(decoded.id).toBe(userId)
  })

  test('token JWT expirado lanza error al verificar', () => {
    const tokenExpirado = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
      expiresIn: '-1s',
    })
    expect(() => verificarToken(tokenExpirado)).toThrow()
  })
})
