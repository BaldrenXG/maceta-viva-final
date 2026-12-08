import { useAuth } from '../context/AuthContext'
import '../components/Item/FormularioProducto.css'

function Perfil() {
  const { usuario, logout } = useAuth()

  return (
    <section className="formulario">
      <h1 className="formulario__titulo">Mi perfil</h1>
      <p>Sesión iniciada como <strong>{usuario.email}</strong></p>
      <button type="button" className="formulario__boton" onClick={logout}>
        Cerrar sesión
      </button>
    </section>
  )
}

export default Perfil
