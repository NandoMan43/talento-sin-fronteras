# Talento Sin Fronteras

Plataforma digital para conectar creadores, artistas y makers latinoamericanos con oportunidades laborales y colaboraciones. Incluye autenticación por JWT y un portafolio público de proyectos con subida local de imágenes.

## Tecnologías

| Capa | Stack |
|------|--------|
| Backend | Node.js, Express, Sequelize, PostgreSQL |
| Frontend | React 18, Vite 5, Tailwind CSS, React Router |
| Auth | JWT (`jsonwebtoken`), contraseñas con `bcryptjs` |
| Archivos | Multer (carpeta `backend/uploads`) |

Herramientas de calidad: ESLint, Prettier.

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
│   │   └── app.js
│   ├── uploads/          # Archivos subidos (gitignored salvo .gitkeep)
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
├── package.json          # lint y formato (opcional)
├── .eslintrc.js
├── .prettierrc
└── README.md
```

## Notas

- Sequelize sincroniza los modelos al arrancar con `sync({ alter: true })` (adecuado para desarrollo; en producción conviene migraciones explícitas).
- Las imágenes se sirven desde `GET http://localhost:3000/uploads/<archivo>`.

## Licencia

MIT
