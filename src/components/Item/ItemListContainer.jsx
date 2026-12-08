import { useEffect, useState } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { docsConId } from '../../utils/helpers'
import Item from './Item'
import './ItemListContainer.css'

function ItemListContainer({ titulo, soloOfertas = false }) {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const productosRef = collection(db, 'productos')
    const consulta = soloOfertas ? query(productosRef, where('oferta', '==', true)) : productosRef

    getDocs(consulta)
      .then((snap) => setProductos(docsConId(snap)))
      .catch(() => setError('No pudimos cargar el catálogo. Probá recargar la página.'))
      .finally(() => setCargando(false))
  }, [soloOfertas])

  return (
    <section className="catalogo">
      <h1 className="catalogo__titulo">{titulo}</h1>

      {cargando && <p className="estado">Cargando productos…</p>}
      {error && <p className="estado estado--error">{error}</p>}
      {!cargando && !error && productos.length === 0 && (
        <p className="estado">No hay productos para mostrar.</p>
      )}

      {!cargando && !error && (
        <div className="catalogo__grilla">
          {productos.map((producto) => (
            <Item key={producto.id} {...producto} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ItemListContainer
