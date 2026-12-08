import { createContext, useContext, useState } from 'react'

const CarritoContext = createContext()

export function CarritoProvider({ children }) {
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

  const quitarDelCarrito = (id) => setCarrito(carrito.filter((p) => p.id !== id))

  const vaciarCarrito = () => setCarrito([])

  const cantidadTotal = carrito.reduce((acc, p) => acc + p.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{ carrito, agregarAlCarrito, quitarDelCarrito, vaciarCarrito, cantidadTotal }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCarrito = () => useContext(CarritoContext)
