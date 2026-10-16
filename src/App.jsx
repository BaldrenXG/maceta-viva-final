import { useState } from 'react'
import Layout from './components/Layout/Layout'
import ItemListContainer from './components/Item/ItemListContainer'
import Cart from './components/Cart/Cart'

function App() {
  const [carrito, setCarrito] = useState([])

  const agregarAlCarrito = (nuevo) => {
    const existente = carrito.find((p) => p.id === nuevo.id)

    if (existente) {
      // Si ya estaba, sumamos la cantidad sin pasar el stock
      setCarrito(
        carrito.map((p) =>
          p.id === nuevo.id
            ? { ...p, cantidad: Math.min(p.cantidad + nuevo.cantidad, nuevo.stock) }
            : p,
        ),
      )
    } else {
      setCarrito([...carrito, nuevo])
    }
  }

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((p) => p.id !== id))
  }

  const vaciarCarrito = () => setCarrito([])

  const cantidadTotal = carrito.reduce((acc, p) => acc + p.cantidad, 0)

  return (
    <Layout cantidadCarrito={cantidadTotal}>
      <ItemListContainer titulo="Nuestras plantas y macetas" onAgregar={agregarAlCarrito} />
      <Cart carrito={carrito} onQuitar={quitarDelCarrito} onVaciar={vaciarCarrito} />
    </Layout>
  )
}

export default App
