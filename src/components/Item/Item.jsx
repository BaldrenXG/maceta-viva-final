import './Item.css'

function Item({ nombre, categoria, descripcion, precio, imagen }) {
  const precioFormateado = precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })

  return (
    <article className="item">
      <img className="item__imagen" src={imagen} alt={nombre} loading="lazy" />
      <div className="item__cuerpo">
        <p className="item__categoria">{categoria}</p>
        <h2 className="item__nombre">{nombre}</h2>
        <p className="item__descripcion">{descripcion}</p>
        <p className="item__precio">{precioFormateado}</p>
      </div>
    </article>
  )
}

export default Item
