import { Link } from 'react-router-dom'
import { useCarrito } from '../../context/CarritoContext'
import './Cart.css'

const formatear = (numero) =>
  numero.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })

function Cart() {
  const { carrito, quitarDelCarrito, vaciarCarrito } = useCarrito()
  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0)

  return (
    <section className="cart">
      <h1 className="cart__titulo">Tu carrito</h1>

      {carrito.length === 0 ? (
        <p className="cart__vacio">Todavía no agregaste productos. <Link to="/productos">Ver productos</Link></p>
      ) : (
        <>
          <ul className="cart__lista">
            {carrito.map((p) => (
              <li key={p.id} className="cart__item">
                <img className="cart__imagen" src={p.imagen} alt={p.nombre} />
                <div className="cart__info">
                  <h3 className="cart__nombre">{p.nombre}</h3>
                  <p className="cart__detalle">
                    {p.cantidad} × {formatear(p.precio)}
                  </p>
                </div>
                <p className="cart__subtotal">{formatear(p.precio * p.cantidad)}</p>
                <button
                  type="button"
                  className="cart__quitar"
                  onClick={() => quitarDelCarrito(p.id)}
                  aria-label={`Quitar ${p.nombre} del carrito`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <div className="cart__pie">
            <p className="cart__total">
              Total: <strong>{formatear(total)}</strong>
            </p>
            <button type="button" className="cart__vaciar" onClick={vaciarCarrito}>
              Vaciar carrito
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart