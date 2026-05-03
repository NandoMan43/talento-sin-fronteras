import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Portfolio from './pages/Portfolio.jsx'
import CreateProject from './pages/CreateProject.jsx'
import Mockups from './pages/Mockups.jsx'
import { useAuth } from './context/AuthContext.jsx'

function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <p className="text-sm font-medium text-slate-600">Cargando…</p>
        </div>
      </div>
    )
  }

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  return children
}

function ContenidoPrincipal() {
  const { pathname } = useLocation()
  const sinPaddingSuperior = ['/login', '/register', '/mockups'].includes(pathname)
  const mainClass = sinPaddingSuperior
    ? 'w-full flex-1 px-0 py-0'
    : 'mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8'

  return (
    <main className={mainClass}>
      <Routes>
        <Route path="/" element={<Navigate to="/portfolio" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route
          path="/portfolio/nuevo"
          element={
            <RutaProtegida>
              <CreateProject />
            </RutaProtegida>
          }
        />
        <Route path="/mockups" element={<Mockups />} />
      </Routes>
    </main>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const mostrarNavbar = pathname !== '/mockups'

  return (
    <div className="flex min-h-screen flex-col bg-white">
      {mostrarNavbar && <Navbar />}
      <ContenidoPrincipal />
    </div>
  )
}
