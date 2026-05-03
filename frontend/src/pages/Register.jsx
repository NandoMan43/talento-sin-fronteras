import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const inputClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

const selectClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

export default function Register() {
  const navigate = useNavigate()
  const { registrar, estaAutenticado } = useAuth()
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rol, setRol] = useState('creador')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (estaAutenticado) {
      navigate('/portfolio', { replace: true })
    }
  }, [estaAutenticado, navigate])

  const manejarSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      await registrar({ nombre, email, password, rol })
      navigate('/portfolio', { replace: true })
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || 'No se pudo completar el registro'
      setError(mensaje)
    } finally {
      setEnviando(false)
    }
  }

  return (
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
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline">
              Iniciar sesión
            </Link>
          </p>

          <form onSubmit={manejarSubmit} className="mt-10 space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {error}
              </div>
            )}
            <div>
              <label htmlFor="nombre" className="text-sm font-medium text-slate-700">
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Tu nombre o marca"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-slate-700">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-medium text-slate-700">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="rol" className="text-sm font-medium text-slate-700">
                Rol
              </label>
              <select
                id="rol"
                value={rol}
                onChange={(e) => setRol(e.target.value)}
                className={selectClass}
              >
                <option value="creador">Creador</option>
                <option value="empresa">Empresa</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={enviando}
              className="mt-2 w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando ? 'Creando cuenta…' : 'Registrarse'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
