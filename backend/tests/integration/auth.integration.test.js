const request = require('supertest')
const jwt = require('jsonwebtoken')

jest.mock('../../src/models', () => ({
  User: {
    findOne: jest.fn(),
    create: jest.fn(),
    findByPk: jest.fn(),
  },
  Project: {},
}))

const { User } = require('../../src/models')
const createApp = require('../../src/createApp')

describe('Integración — /api/auth', () => {
  let app

  beforeAll(() => {
    app = createApp()
  })

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('POST /api/auth/register con datos válidos devuelve 201 y token JWT', async () => {
    User.findOne.mockResolvedValue(null)
    User.create.mockResolvedValue({
      id: 'user-uuid-1',
      nombre: 'Ana Test',
      email: 'ana@test.com',
      password: 'hashed',
      rol: 'creador',
      toJSON() {
        return {
          id: this.id,
          nombre: this.nombre,
          email: this.email,
          password: this.password,
          rol: this.rol,
        }
      },
    })

    const res = await request(app).post('/api/auth/register').send({
      nombre: 'Ana Test',
      email: 'ana@test.com',
      password: 'password123',
      rol: 'creador',
    })

    expect(res.status).toBe(201)
    expect(res.body.token).toBeDefined()
    expect(res.body.token.split('.')).toHaveLength(3)
    expect(res.body.usuario).toMatchObject({
      nombre: 'Ana Test',
      email: 'ana@test.com',
      rol: 'creador',
    })
    expect(res.body.usuario.password).toBeUndefined()
  })

  test('POST /api/auth/register con email duplicado devuelve 400', async () => {
    User.findOne.mockResolvedValue({ id: 'existente', email: 'dup@test.com' })

    const res = await request(app).post('/api/auth/register').send({
      nombre: 'Otro',
      email: 'dup@test.com',
      password: 'password123',
    })

    expect(res.status).toBe(400)
    expect(res.body.mensaje).toMatch(/correo/i)
    expect(User.create).not.toHaveBeenCalled()
  })

  test('POST /api/auth/login con credenciales correctas devuelve 200 y token', async () => {
    const bcrypt = require('bcryptjs')
    const hash = await bcrypt.hash('password123', 10)

    User.findOne.mockResolvedValue({
      id: 'user-uuid-2',
      nombre: 'Luis Test',
      email: 'luis@test.com',
      password: hash,
      rol: 'creador',
      toJSON() {
        return {
          id: this.id,
          nombre: this.nombre,
          email: this.email,
          password: this.password,
          rol: this.rol,
        }
      },
    })

    const res = await request(app).post('/api/auth/login').send({
      email: 'luis@test.com',
      password: 'password123',
    })

    expect(res.status).toBe(200)
    expect(res.body.token).toBeDefined()
    const decoded = jwt.verify(res.body.token, process.env.JWT_SECRET)
    expect(decoded.id).toBe('user-uuid-2')
    expect(res.body.usuario.email).toBe('luis@test.com')
  })

  test('POST /api/auth/login con contraseña incorrecta devuelve 401', async () => {
    const bcrypt = require('bcryptjs')
    const hash = await bcrypt.hash('password123', 10)

    User.findOne.mockResolvedValue({
      id: 'user-uuid-3',
      email: 'fail@test.com',
      password: hash,
      toJSON() {
        return { id: this.id, email: this.email, password: this.password }
      },
    })

    const res = await request(app).post('/api/auth/login').send({
      email: 'fail@test.com',
      password: 'mal-password',
    })

    expect(res.status).toBe(401)
  })

  test('POST /api/auth/register sin campos obligatorios devuelve 400', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'solo@test.com' })
    expect(res.status).toBe(400)
  })

  test('GET /api/auth/me con token válido devuelve 200', async () => {
    const usuario = {
      id: 'user-me',
      nombre: 'Perfil Test',
      email: 'me@test.com',
      rol: 'creador',
      toJSON() {
        return { id: this.id, nombre: this.nombre, email: this.email, rol: this.rol }
      },
    }
    User.findByPk.mockResolvedValue(usuario)

    const token = jwt.sign({ id: 'user-me' }, process.env.JWT_SECRET)
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)

    expect(res.status).toBe(200)
    expect(res.body.usuario.email).toBe('me@test.com')
  })

  test('GET /api/auth/me sin token devuelve 401', async () => {
    const res = await request(app).get('/api/auth/me')
    expect(res.status).toBe(401)
  })

  test('GET /api/auth/me con usuario inexistente devuelve 401', async () => {
    User.findByPk.mockResolvedValue(null)
    const token = jwt.sign({ id: 'no-existe' }, process.env.JWT_SECRET)
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`)
    expect(res.status).toBe(401)
  })

  test('POST /api/auth/login con email inexistente devuelve 401', async () => {
    User.findOne.mockResolvedValue(null)
    const res = await request(app).post('/api/auth/login').send({
      email: 'nadie@test.com',
      password: 'password123',
    })
    expect(res.status).toBe(401)
  })
})
