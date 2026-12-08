import { NavLink } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { useCarrito } from '../../context/CarritoContext'
import { useAuth } from '../../context/AuthContext'
import './Layout.css'

function Layout({ children }) {
  const { cantidadTotal } = useCarrito()
  const { usuario, esAdmin } = useAuth()

  return (
    <div className="layout">
      <Header />

      <nav className="nav" aria-label="Navegación principal">
        <ul className="nav__list">
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/productos">Productos</NavLink></li>
          <li><NavLink to="/nosotros">Nosotros</NavLink></li>
          <li><NavLink to="/carrito">Carrito ({cantidadTotal})</NavLink></li>
          {usuario ? (
            <>
              {esAdmin && <li><NavLink to="/gestion">Gestión</NavLink></li>}
              <li><NavLink to="/perfil">Perfil</NavLink></li>
            </>
          ) : (
            <li><NavLink to="/login">Ingresar</NavLink></li>
          )}
        </ul>
      </nav>

      <main className="layout__main">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default Layout
