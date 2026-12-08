import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import ItemListContainer from './components/Item/ItemListContainer'
import Cart from './components/Cart/Cart'
import ProtectedRoute from './components/ProtectedRoute'
import Nosotros from './pages/Nosotros'
import Login from './pages/Login'
import Gestion from './pages/Gestion'
import Perfil from './pages/Perfil'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ItemListContainer key="ofertas" titulo="Productos en oferta" soloOfertas />} />
        <Route path="/productos" element={<ItemListContainer key="todos" titulo="Nuestras plantas y macetas" />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/login" element={<Login />} />
        <Route path="/gestion" element={<ProtectedRoute soloAdmin><Gestion /></ProtectedRoute>} />
        <Route path="/perfil" element={<ProtectedRoute><Perfil /></ProtectedRoute>} />
        <Route path="*" element={<p className="estado">Página no encontrada.</p>} />
      </Routes>
    </Layout>
  )
}

export default App
