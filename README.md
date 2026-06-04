# Talento Sin Fronteras

Plataforma digital para conectar creadores, artistas y makers latinoamericanos con oportunidades laborales y colaboraciones. Incluye autenticación por JWT y un portafolio público de proyectos con subida local de imágenes.

## Tecnologías

| Capa | Stack |
|------|--------|
| Backend | Node.js, Express, Sequelize, PostgreSQL |
| Frontend | React 18, Vite 5, Tailwind CSS, React Router |
| Auth | JWT (`jsonwebtoken`), contraseñas con `bcryptjs` |
| Archivos | Multer (carpeta `backend/uploads`) |

Herramientas de calidad: ESLint, Prettier, Jest, Playwright, Swagger, JSDoc, Docker, GitHub Actions.

**Producción (placeholder):** [https://talento-sin-fronteras.vercel.app](https://talento-sin-fronteras.vercel.app) — actualiza esta URL cuando despliegues.

## Requisitos previos

- Node.js 18 o superior
- PostgreSQL en ejecución y una base de datos creada (por ejemplo `talento_sin_fronteras`)

## Instalación

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edita .env con tus credenciales de PostgreSQL y un JWT_SECRET seguro
npm run dev
```

El servidor escucha en **http://localhost:3000**.

### Frontend

En otra terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

La aplicación se sirve en **http://localhost:5173**. El proxy de Vite reenvía `/api` y `/uploads` al backend en el puerto 3000.

### Lint y formato (opcional, desde la raíz del repo)

```bash
npm install
npm run lint
npm run format
```

## Variables de entorno

### Backend (`backend/.env`)

| Variable | Descripción |
|----------|-------------|
| `PORT` | Puerto HTTP (por defecto 3000) |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Conexión PostgreSQL |
| `JWT_SECRET` | Clave para firmar tokens (obligatorio en producción) |
| `JWT_EXPIRES_IN` | Caducidad del JWT (ej. `7d`) |

Plantilla: `backend/.env.example`.

### Frontend (`frontend/.env`)

| Variable | Descripción |
|----------|-------------|
| `VITE_API_URL` | Base URL de la API (en desarrollo suele ser `/api` con el proxy de Vite) |
| `VITE_API_ORIGIN` | Origen del backend para concatenar rutas de imágenes `/uploads/...` si el front y el API no comparten el mismo host |

Plantilla: `frontend/.env.example`.

## API — Endpoints

### Autenticación (`/api/auth`)

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Registro. Body JSON: `nombre`, `email`, `password`, `rol` (`creador` \| `empresa`). Respuesta: `token`, `usuario` (sin contraseña). |
| POST | `/api/auth/login` | No | Login. Body JSON: `email`, `password`. Respuesta: `token`, `usuario`. |
| GET | `/api/auth/me` | JWT | Perfil del usuario autenticado. Header: `Authorization: Bearer <token>`. |

### Portafolio (`/api/portfolio`)

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/api/portfolio` | No | Lista todos los proyectos con datos del creador. |
| GET | `/api/portfolio/:id` | No | Detalle de un proyecto con creador. |
| POST | `/api/portfolio` | JWT | Crea proyecto. `multipart/form-data`: `titulo`, `descripcion`, `categoria`, archivo opcional `imagen`. |

Categorías válidas: `diseño`, `desarrollo`, `musica`, `arte`, `otro`.

Salud del servidor: `GET /api/health`.

### Documentación interactiva (Swagger)

Con el backend en ejecución, abre **http://localhost:3000/api/docs** para explorar y probar los endpoints. El JSON OpenAPI está en `GET /api/docs.json`.

## Pruebas

### Backend — unitarias e integración (Jest)

```bash
cd backend
npm install
npm test              # Todas las pruebas con cobertura (umbral 85%)
npm run test:unit     # Solo tests/unit
npm run test:integration  # Solo tests/integration (mocks de Sequelize)
```

Variables de entorno de prueba se cargan desde `backend/tests/setup.js`. Las pruebas de integración **no requieren PostgreSQL** (usan `jest.mock()` sobre los modelos).

### E2E (Playwright)

Desde la raíz del repositorio (requiere PostgreSQL en ejecución para el backend):

```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Playwright arranca automáticamente backend (`:3000`) y frontend (`:5173`) si no están activos. Configuración: `playwright.config.js`.

### Documentación de código (JSDoc)

```bash
cd backend
npm run docs
```

Salida en `backend/docs/jsdoc/`.

## Docker

1. Copia las variables de entorno:

```bash
cp .env.docker.example .env
# Edita JWT_SECRET y contraseñas
```

2. Levanta los tres servicios (PostgreSQL, API, frontend con nginx):

```bash
docker-compose up --build
```

| Servicio | URL |
|----------|-----|
| Frontend | http://localhost |
| API | http://localhost:3000 |
| Swagger | http://localhost:3000/api/docs |
| PostgreSQL | `localhost:5432` |

El frontend en Docker hace proxy de `/api` y `/uploads` hacia el contenedor `backend`.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): en cada push/PR a `main` y `develop` ejecuta lint, pruebas Jest con cobertura (artefacto `coverage-report`) y build del frontend.
- **Deploy** (`.github/workflows/deploy.yml`): tras un CI exitoso en `main`, despliega frontend en Vercel y backend en Railway.

Secrets requeridos en GitHub: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `RAILWAY_TOKEN`.

## Estructura del proyecto

```
talento-sin-fronteras/
├── backend/
│   ├── src/
│   │   ├── config/database.js
│   │   ├── controllers/
│   │   ├── middlewares/authMiddleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Project.js
│   │   │   └── index.js    # asociaciones User ↔ Project
│   │   ├── routes/
│   │   ├── createApp.js
│   │   └── app.js
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── uploads/
│   ├── Dockerfile
│   ├── jest.config.js
│   ├── jsdoc.config.json
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── tests/e2e/            # Playwright
├── .github/workflows/    # ci.yml, deploy.yml
├── docker-compose.yml
├── .env.docker.example
├── playwright.config.js
├── package.json          # lint, formato y E2E
├── .eslintrc.js
├── .prettierrc
└── README.md
```

## Notas

- Sequelize sincroniza los modelos al arrancar con `sync({ alter: true })` (adecuado para desarrollo; en producción conviene migraciones explícitas).
- Las imágenes se sirven desde `GET http://localhost:3000/uploads/<archivo>`.

## Licencia

MIT
