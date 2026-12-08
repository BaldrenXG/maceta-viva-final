import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, soloAdmin = false }) {
  const { usuario, esAdmin, cargando } = useAuth()
  const location = useLocation()

  if (cargando) return <p className="estado">Verificando sesión…</p>
  if (!usuario) return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  if (soloAdmin && !esAdmin) {
    return <p className="estado estado--error">No tenés permisos para acceder a esta sección.</p>
  }
  return children
}

export default ProtectedRoute
