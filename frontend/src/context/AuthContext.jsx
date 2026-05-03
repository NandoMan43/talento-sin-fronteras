import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

const TOKEN_KEY = 'tsf_token'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  const guardarSesion = useCallback((token, datosUsuario) => {
    localStorage.setItem(TOKEN_KEY, token)
    setUsuario(datosUsuario)
  }, [])

  const cerrarSesion = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUsuario(null)
  }, [])

  const cargarUsuario = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setCargando(false)
      return
    }
    try {
      const { data } = await api.get('/auth/me')
      setUsuario(data.usuario)
    } catch {
      localStorage.removeItem(TOKEN_KEY)
      setUsuario(null)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargarUsuario()
  }, [cargarUsuario])

  const iniciarSesion = useCallback(
    async (email, password) => {
      const { data } = await api.post('/auth/login', { email, password })
      guardarSesion(data.token, data.usuario)
      return data
    },
    [guardarSesion],
  )

  const registrar = useCallback(
    async (payload) => {
      const { data } = await api.post('/auth/register', payload)
      guardarSesion(data.token, data.usuario)
      return data
    },
    [guardarSesion],
  )

  const valor = useMemo(
    () => ({
      usuario,
      cargando,
      iniciarSesion,
      registrar,
      cerrarSesion,
      estaAutenticado: Boolean(usuario),
    }),
    [usuario, cargando, iniciarSesion, registrar, cerrarSesion],
  )

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return ctx
}
