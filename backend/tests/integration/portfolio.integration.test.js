const request = require('supertest')
const jwt = require('jsonwebtoken')

jest.mock('../../src/models', () => ({
  User: {
    findByPk: jest.fn(),
  },
  Project: {
    findAll: jest.fn(),
    findByPk: jest.fn(),
    create: jest.fn(),
  },
}))

const { User, Project } = require('../../src/models')
const createApp = require('../../src/createApp')

describe('Integración — /api/portfolio', () => {
  let app
  const userId = 'creador-uuid-1'
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET)

  const usuarioMock = {
    id: userId,
    nombre: 'Creador Test',
    email: 'creador@test.com',
    rol: 'creador',
  }

  beforeAll(() => {
    app = createApp()
  })

  beforeEach(() => {
    jest.clearAllMocks()
    User.findByPk.mockResolvedValue(usuarioMock)
  })

  test('GET /api/portfolio devuelve 200 y array', async () => {
    Project.findAll.mockResolvedValue([
      {
        id: 'proj-1',
        titulo: 'Proyecto demo',
        categoria: 'diseño',
        creador: usuarioMock,
      },
    ])

    const res = await request(app).get('/api/portfolio')

    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBe(true)
    expect(res.body).toHaveLength(1)
    expect(res.body[0].titulo).toBe('Proyecto demo')
  })

  test('POST /api/portfolio sin token devuelve 401', async () => {
    const res = await request(app).post('/api/portfolio').send({
      titulo: 'Sin auth',
      categoria: 'arte',
    })

    expect(res.status).toBe(401)
    expect(res.body.mensaje).toMatch(/token/i)
    expect(Project.create).not.toHaveBeenCalled()
  })

  test('POST /api/portfolio con token válido y datos correctos devuelve 201', async () => {
    const proyectoCreado = {
      id: 'proj-nuevo',
      titulo: 'Nuevo proyecto E2E',
      descripcion: null,
      categoria: 'desarrollo',
      imagen_url: null,
      userId,
      creador: usuarioMock,
    }

    Project.create.mockResolvedValue({ id: 'proj-nuevo', ...proyectoCreado })
    Project.findByPk.mockResolvedValue(proyectoCreado)

    const res = await request(app)
      .post('/api/portfolio')
      .set('Authorization', `Bearer ${token}`)
      .field('titulo', 'Nuevo proyecto E2E')
      .field('categoria', 'desarrollo')

    expect(res.status).toBe(201)
    expect(res.body.titulo).toBe('Nuevo proyecto E2E')
    expect(res.body.categoria).toBe('desarrollo')
    expect(Project.create).toHaveBeenCalled()
  })

  test('GET /api/portfolio/:id devuelve 200 con proyecto existente', async () => {
    Project.findByPk.mockResolvedValue({
      id: 'proj-detalle',
      titulo: 'Detalle',
      categoria: 'arte',
      creador: usuarioMock,
    })

    const res = await request(app).get('/api/portfolio/proj-detalle')
    expect(res.status).toBe(200)
    expect(res.body.titulo).toBe('Detalle')
  })

  test('GET /api/portfolio/:id inexistente devuelve 404', async () => {
    Project.findByPk.mockResolvedValue(null)
    const res = await request(app).get('/api/portfolio/no-existe')
    expect(res.status).toBe(404)
  })

  test('POST /api/portfolio con categoría inválida devuelve 400', async () => {
    const res = await request(app)
      .post('/api/portfolio')
      .set('Authorization', `Bearer ${token}`)
      .field('titulo', 'Proyecto mal categorizado')
      .field('categoria', 'invalida')

    expect(res.status).toBe(400)
    expect(Project.create).not.toHaveBeenCalled()
  })

  test('GET /api/health responde ok', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.estado).toBe('ok')
  })

  test('POST /api/portfolio sin título devuelve 400', async () => {
    const res = await request(app)
      .post('/api/portfolio')
      .set('Authorization', `Bearer ${token}`)
      .field('categoria', 'arte')

    expect(res.status).toBe(400)
  })

  test('POST /api/portfolio con token inválido devuelve 401', async () => {
    const res = await request(app)
      .post('/api/portfolio')
      .set('Authorization', 'Bearer token-invalido')
      .field('titulo', 'Test')
      .field('categoria', 'arte')

    expect(res.status).toBe(401)
  })
})
