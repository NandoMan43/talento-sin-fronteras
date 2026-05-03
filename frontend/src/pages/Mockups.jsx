import ProjectCard from '../components/ProjectCard.jsx'

/**
 * Vistas estáticas para capturas (p. ej. Figma). Escala 0.6 vía CSS zoom (ideal en Chrome).
 * Ruta: /mockups (sin navbar global de la app — cada bloque incluye su propia barra).
 */

const inputClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm placeholder:text-slate-400'

const selectClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm'

function MockNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <span className="group flex items-center gap-2 text-lg font-bold tracking-tight text-indigo-700">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-sm ring-1 ring-indigo-600/10">
            TS
          </span>
          <span className="hidden sm:inline">Talento Sin Fronteras</span>
        </span>
        <nav className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
          <span className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
            Portafolio
          </span>
          <span className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600">Iniciar sesión</span>
          <span className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm">
            Registrarse
          </span>
        </nav>
      </div>
    </header>
  )
}

function MarcoMockup({ titulo, subtitulo, children }) {
  return (
    <section className="border-b border-slate-200 bg-slate-100 py-12">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">{titulo}</p>
        <h2 className="mt-2 text-lg font-bold text-slate-900">{subtitulo}</h2>
      </div>
      <div className="mt-8 flex justify-center overflow-x-auto px-4 pb-4">
        {/* Escala 0.6 para exportar a Figma; zoom funciona bien en Chromium */}
        <div
          className="origin-top shadow-2xl ring-1 ring-slate-200/80"
          style={{ zoom: 0.6, width: '1280px', maxWidth: 'none' }}
        >
          <div className="bg-white">{children}</div>
        </div>
      </div>
    </section>
  )
}

function LoginEstatico() {
  return (
    <>
      <MockNavbar />
      <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-white lg:flex-row">
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-800 px-8 py-12 text-white lg:w-1/2 lg:min-h-[calc(100vh-4rem)] lg:px-14 lg:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">Bienvenido de nuevo</p>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              Conecta tu talento con oportunidades reales
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-indigo-100">
              Accede a tu cuenta para publicar proyectos, descubrir colaboraciones y formar parte de la comunidad
              latinoamericana de creadores y empresas.
            </p>
          </div>
          <div className="relative z-10 mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-8 lg:mt-0">
            <div>
              <p className="text-2xl font-bold text-white">+12k</p>
              <p className="text-sm text-indigo-200">Perfiles activos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">40+</p>
              <p className="text-sm text-indigo-200">Países</p>
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:w-1/2 lg:px-16 lg:py-16">
          <div className="mx-auto w-full max-w-md">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Iniciar sesión</h2>
            <p className="mt-2 text-sm text-slate-600">
              ¿No tienes cuenta?{' '}
              <span className="font-semibold text-indigo-600">Crear cuenta gratis</span>
            </p>
            <div className="mt-10 space-y-6">
              <div>
                <label className="text-sm font-medium text-slate-700">Correo electrónico</label>
                <input type="email" readOnly placeholder="tu@email.com" className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Contraseña</label>
                <input type="password" readOnly placeholder="••••••••" className={inputClass} />
              </div>
              <button
                type="button"
                className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25"
              >
                Entrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function RegisterEstatico() {
  return (
    <>
      <MockNavbar />
      <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-white lg:flex-row">
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-800 px-8 py-12 text-white lg:w-1/2 lg:min-h-[calc(100vh-4rem)] lg:px-14 lg:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20h20v20H20z' fill='%23ffffff' fill-opacity='0.06'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">Únete hoy</p>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              Tu próxima colaboración empieza aquí
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-indigo-100">
              Crea tu perfil como creador o empresa y accede a un ecosistema pensado para el talento latinoamericano.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-indigo-100">
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                  ✓
                </span>
                Portafolio público y visibilidad
              </li>
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                  ✓
                </span>
                Conexión directa con oportunidades
              </li>
            </ul>
          </div>
          <p className="relative z-10 text-sm text-indigo-200">
            Al registrarte aceptas nuestros términos de uso y privacidad.
          </p>
        </div>
        <div className="flex flex-1 flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:w-1/2 lg:px-16 lg:py-16">
          <div className="mx-auto w-full max-w-md">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Crear cuenta</h2>
            <p className="mt-2 text-sm text-slate-600">
              ¿Ya tienes cuenta? <span className="font-semibold text-indigo-600">Iniciar sesión</span>
            </p>
            <div className="mt-10 space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-700">Nombre</label>
                <input type="text" readOnly placeholder="Tu nombre o marca" className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Correo electrónico</label>
                <input type="email" readOnly placeholder="tu@email.com" className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Contraseña</label>
                <input type="password" readOnly placeholder="Mínimo 6 caracteres" className={inputClass} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Rol</label>
                <select disabled className={selectClass} defaultValue="creador">
                  <option value="creador">Creador</option>
                  <option value="empresa">Empresa</option>
                </select>
              </div>
              <button
                type="button"
                className="mt-2 w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25"
              >
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const PROYECTOS_DEMO = [
  {
    id: 'demo-1',
    titulo: 'Identidad visual — Festival Urbano',
    descripcion: 'Sistema gráfico, motion y piezas para redes del festival.',
    categoria: 'diseño',
    imagen_url: null,
    creador: { nombre: 'María González' },
  },
  {
    id: 'demo-2',
    titulo: 'EP experimental — Luces del sur',
    descripcion: 'Producción y mezcla de un álbum de electrónica fusionada con folklore.',
    categoria: 'musica',
    imagen_url: null,
    creador: { nombre: 'Diego Ríos' },
  },
  {
    id: 'demo-3',
    titulo: 'App comunitaria de trueque',
    descripcion: 'React Native + Node para intercambio local entre makers.',
    categoria: 'desarrollo',
    imagen_url: null,
    creador: { nombre: 'Ana Costa' },
  },
]

function PortfolioEstatico() {
  return (
    <>
      <MockNavbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <section className="relative overflow-hidden rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-white via-indigo-50/40 to-white px-6 py-12 shadow-sm sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-indigo-600/5 blur-3xl" />
            <div className="relative mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Portafolio público</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                Talento latinoamericano, <span className="text-indigo-700">sin fronteras</span>
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Descubre proyectos de diseño, desarrollo, música y arte. Conecta con creadores y abre nuevas
                colaboraciones.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20">
                  Crear cuenta
                </span>
                <span className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                  Ya tengo cuenta
                </span>
              </div>
            </div>
          </section>
          <section>
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Proyectos destacados</h2>
                <p className="mt-1 text-sm text-slate-600">Explora el trabajo de la comunidad.</p>
              </div>
              <p className="text-sm font-medium text-slate-500">3 proyectos</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {PROYECTOS_DEMO.map((p) => (
                <ProjectCard key={p.id} proyecto={p} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

function CreateProjectEstatico() {
  return (
    <>
      <MockNavbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-6rem)] items-start justify-center py-8 sm:py-12">
          <div className="w-full max-w-lg">
            <div className="mb-8 text-center sm:text-left">
              <span className="inline-flex items-center text-sm font-medium text-indigo-600">← Volver al portafolio</span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">Nuevo proyecto</h1>
              <p className="mt-2 text-slate-600">
                Completa los datos y, si quieres, añade una imagen representativa.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/50 sm:p-10">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-sm font-medium text-slate-700">Título</label>
                  <input
                    type="text"
                    readOnly
                    placeholder="Ej. Identidad visual para festival"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Descripción</label>
                  <textarea
                    readOnly
                    rows={4}
                    placeholder="Describe brevemente el proyecto, herramientas o tu rol."
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Categoría</label>
                  <select disabled className={selectClass} defaultValue="diseño">
                    <option value="diseño">Diseño</option>
                    <option value="desarrollo">Desarrollo</option>
                    <option value="musica">Música</option>
                    <option value="arte">Arte</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">
                    Imagen <span className="font-normal text-slate-500">(opcional)</span>
                  </label>
                  <input
                    type="file"
                    disabled
                    className="mt-1.5 block w-full text-sm text-slate-600 file:mr-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-indigo-700"
                  />
                </div>
                <button
                  type="button"
                  className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25"
                >
                  Publicar proyecto
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export default function Mockups() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="border-b border-slate-200 bg-white px-4 py-6 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Mockups — Talento Sin Fronteras</h1>
        <p className="mt-2 text-sm text-slate-600">
          Cuatro pantallas a escala <strong className="text-indigo-700">0.6</strong> (zoom CSS). Captura cada bloque para
          importar a Figma. Usa Chromium para mejor soporte de <code className="rounded bg-slate-100 px-1">zoom</code>.
        </p>
      </div>

      <MarcoMockup titulo="01" subtitulo="Login — layout 50/50 + navbar">
        <LoginEstatico />
      </MarcoMockup>

      <MarcoMockup titulo="02" subtitulo="Registro — layout 50/50 + navbar">
        <RegisterEstatico />
      </MarcoMockup>

      <MarcoMockup titulo="03" subtitulo="Portafolio — navbar + hero + grid 3 columnas">
        <PortfolioEstatico />
      </MarcoMockup>

      <MarcoMockup titulo="04" subtitulo="Nuevo proyecto — formulario en card centrada">
        <CreateProjectEstatico />
      </MarcoMockup>

      <footer className="py-10 text-center text-xs text-slate-500">Fin de mockups · /mockups</footer>
    </div>
  )
}
