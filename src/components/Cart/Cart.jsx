import './Cart.css'

const formatear = (numero) =>
  numero.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })

function Cart({ carrito, onQuitar, onVaciar }) {
  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0)

  return (
    <section className="cart" id="carrito">
      <h2 className="cart__titulo">Tu carrito</h2>

      {carrito.length === 0 ? (
        <p className="cart__vacio">Todavía no agregaste productos.</p>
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
                  onClick={() => onQuitar(p.id)}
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
            <button type="button" className="cart__vaciar" onClick={onVaciar}>
              Vaciar carrito
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart