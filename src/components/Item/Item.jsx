import { useState } from 'react'
import { useCarrito } from '../../context/CarritoContext'
import './Item.css'

function Item({ id, nombre, categoria, descripcion, precio, imagen, stock, oferta }) {
  const { agregarAlCarrito } = useCarrito()
  const [cantidad, setCantidad] = useState(1)
  const [mensaje, setMensaje] = useState('')

  const precioFormateado = precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })

  const sumar = () => {
    if (cantidad < stock) setCantidad(cantidad + 1)
  }

  const restar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1)
  }

  const handleAgregar = () => {
    agregarAlCarrito({ id, nombre, precio, imagen, stock, cantidad })
    setMensaje(`Agregaste ${cantidad} al carrito`)
    setCantidad(1)
  }

  return (
    <article className="item">
      <img className="item__imagen" src={imagen} alt={nombre} loading="lazy" />
      <div className="item__cuerpo">
        <p className="item__categoria">
          {categoria}
          {oferta && <span className="item__oferta">Oferta</span>}
        </p>
        <h2 className="item__nombre">{nombre}</h2>
        <p className="item__descripcion">{descripcion}</p>
        <p className="item__precio">{precioFormateado}</p>
        <p className="item__stock">Stock: {stock}</p>

        <div className="item__cantidad">
          <button type="button" onClick={restar} disabled={cantidad <= 1} aria-label="Restar una unidad">−</button>
          <span aria-live="polite">{cantidad}</span>
          <button type="button" onClick={sumar} disabled={cantidad >= stock} aria-label="Sumar una unidad">+</button>
        </div>

        <button type="button" className="item__agregar" onClick={handleAgregar} disabled={stock === 0}>
          {stock === 0 ? 'Sin stock' : 'Agregar al Carrito'}
        </button>

        {mensaje && <p className="item__mensaje">{mensaje}</p>}
      </div>
    </article>
  )
}

export default Item
