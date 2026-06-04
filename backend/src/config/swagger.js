const swaggerJsdoc = require('swagger-jsdoc')

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Talento Sin Fronteras API',
      version: '1.0.0',
      description:
        'API REST para autenticación JWT y portafolio público de proyectos creativos latinoamericanos.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Desarrollo local',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Usuario: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' },
            nombre: { type: 'string', example: 'María García' },
            email: { type: 'string', format: 'email', example: 'maria@ejemplo.com' },
            rol: { type: 'string', enum: ['creador', 'empresa'], example: 'creador' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['nombre', 'email', 'password'],
          properties: {
            nombre: { type: 'string', example: 'María García' },
            email: { type: 'string', format: 'email', example: 'maria@ejemplo.com' },
            password: { type: 'string', format: 'password', example: 'miPassword123' },
            rol: { type: 'string', enum: ['creador', 'empresa'], example: 'creador' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'maria@ejemplo.com' },
            password: { type: 'string', format: 'password', example: 'miPassword123' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
              example:
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InV1aWQifQ.signature',
            },
            usuario: { $ref: '#/components/schemas/Usuario' },
          },
        },
        MeResponse: {
          type: 'object',
          properties: {
            usuario: { $ref: '#/components/schemas/Usuario' },
          },
        },
        Proyecto: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            titulo: { type: 'string', example: 'Identidad visual festival' },
            descripcion: { type: 'string', nullable: true, example: 'Branding completo para evento cultural' },
            categoria: {
              type: 'string',
              enum: ['diseño', 'desarrollo', 'musica', 'arte', 'otro'],
              example: 'diseño',
            },
            imagen_url: { type: 'string', nullable: true, example: '/uploads/123.png' },
            userId: { type: 'string', format: 'uuid' },
            creador: { $ref: '#/components/schemas/Usuario' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        CreateProyectoRequest: {
          type: 'object',
          required: ['titulo', 'categoria'],
          properties: {
            titulo: { type: 'string', example: 'App móvil colaborativa' },
            descripcion: { type: 'string', nullable: true, example: 'React Native + Node.js' },
            categoria: {
              type: 'string',
              enum: ['diseño', 'desarrollo', 'musica', 'arte', 'otro'],
              example: 'desarrollo',
            },
            imagen: { type: 'string', format: 'binary', description: 'Archivo de imagen opcional' },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            mensaje: { type: 'string', example: 'Descripción del error' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
}

const swaggerSpec = swaggerJsdoc(options)

module.exports = swaggerSpec
