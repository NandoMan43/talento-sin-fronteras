import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const inputClass =
  'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20'

export default function Login() {
  const navigate = useNavigate()
  const { iniciarSesion, estaAutenticado } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
      await iniciarSesion(email, password)
      navigate('/portfolio', { replace: true })
    } catch (err) {
      const mensaje = err.response?.data?.mensaje || 'No se pudo iniciar sesión'
      setError(mensaje)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-white lg:flex-row">
      {/* Panel marca — 50% desktop */}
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

      {/* Formulario — 50% desktop */}
      <div className="flex flex-1 flex-col justify-center bg-white px-6 py-12 sm:px-10 lg:w-1/2 lg:px-16 lg:py-16">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Iniciar sesión</h2>
          <p className="mt-2 text-sm text-slate-600">
            ¿No tienes cuenta?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline">
              Crear cuenta gratis
            </Link>
          </p>

          <form onSubmit={manejarSubmit} className="mt-10 space-y-6">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {error}
              </div>
            )}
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
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              disabled={enviando}
              className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
