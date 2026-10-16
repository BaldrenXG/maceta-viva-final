import { useEffect, useState } from 'react'
import Item from './Item'
import FormularioProducto from './FormularioProducto'
import './ItemListContainer.css'

function ItemListContainer({ titulo, onAgregar }) {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const agregarProducto = (nuevo) => {
    if (productos.some((p) => p.id === nuevo.id)) {
      return 'Ya existe un producto con ese Id.'
    }
    setProductos([...productos, nuevo])
    return null
  }

  useEffect(() => {
    fetch('/productos.json')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No pudimos cargar el catálogo. Probá recargar la página.')
        }
        return respuesta.json()
      })
      .then((datos) => setProductos(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <section className="catalogo" id="productos">
      <h1 className="catalogo__titulo">{titulo}</h1>

      {cargando && <p className="catalogo__estado">Cargando productos…</p>}
      {error && <p className="catalogo__estado catalogo__estado--error">{error}</p>}

      {!cargando && !error && (
        <>
          <div className="catalogo__grilla">
            {productos.map((producto) => (
              <Item
                key={producto.id}
                id={producto.id}
                nombre={producto.nombre}
                categoria={producto.categoria}
                descripcion={producto.descripcion}
                precio={producto.precio}
                stock={producto.stock}
                imagen={producto.imagen}
                onAgregar={onAgregar}
              />
            ))}
          </div>

          <FormularioProducto onGuardar={agregarProducto} />
        </>
      )}
    </section>
  )
}

export default ItemListContainer