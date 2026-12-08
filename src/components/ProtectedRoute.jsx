import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children }) {
  const { usuario, cargando } = useAuth()
  const location = useLocation()

  if (cargando) return <p className="estado">Verificando sesión…</p>
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  return children
}

export default ProtectedRoute
