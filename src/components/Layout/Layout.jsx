import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import './Layout.css'

function Layout({ children }) {
  return (
    <div className="layout">
      <Header />

      <nav className="nav" aria-label="Navegación principal">
        <ul className="nav__list">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#productos">Productos</a></li>
          <li><a href="#nosotros">Nosotros</a></li>
          <li><a href="#equipo">Equipo</a></li>
        </ul>
      </nav>

      <main className="layout__main" id="inicio">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default Layout
