import { useEffect, useState } from 'react'
import { addDoc, collection, deleteDoc, doc, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { docsConId, formatearPrecio } from '../utils/helpers'
import FormularioProducto from '../components/Item/FormularioProducto'
import Cupones from '../components/Cupones/Cupones'
import './Gestion.css'

// Carga inicial: sube a Firestore los datos de ejemplo de /public para no cargarlos a mano
async function cargarDatosDeEjemplo() {
  const [productos, equipo] = await Promise.all(
    ['/productos.json', '/equipo.json'].map((url) => fetch(url).then((r) => r.json())),
  )
  await Promise.all([
    ...productos.map((p) => addDoc(collection(db, 'productos'), p)),
    ...equipo.map((m) => addDoc(collection(db, 'equipo'), m)),
  ])
}

function Gestion() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [productoAEditar, setProductoAEditar] = useState(null)

  // Solo hace setState dentro de los callbacks; quien la llama pone cargando en true si hace falta
  const cargarProductos = () =>
    getDocs(collection(db, 'productos'))
      .then((snap) => setProductos(docsConId(snap)))
      .catch(() => setError('No pudimos cargar los productos.'))
      .finally(() => setCargando(false))

  useEffect(() => {
    cargarProductos()
  }, [])

  const eliminar = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"? Esta acción no se puede deshacer.`)) return
    try {
      await deleteDoc(doc(db, 'productos', producto.id))
      if (productoAEditar?.id === producto.id) setProductoAEditar(null)
      setProductos(productos.filter((p) => p.id !== producto.id))
    } catch {
      setError('No se pudo eliminar el producto.')
    }
  }

  const handleGuardado = () => {
    setProductoAEditar(null)
    setCargando(true)
    cargarProductos()
  }

  const handleCargarEjemplo = async () => {
    setCargando(true)
    setError(null)
    try {
      await cargarDatosDeEjemplo()
    } catch {
      setError('No se pudieron cargar los datos de ejemplo.')
    }
    cargarProductos()
  }

  return (
    <section className="gestion">
      <h1>Panel de gestión</h1>

      <div className="gestion__columnas">
        <div className="gestion__lista">
          <h2>Productos</h2>
          {cargando && <p className="estado">Cargando productos…</p>}
          {error && <p className="estado estado--error">{error}</p>}

          {!cargando && productos.length === 0 && (
            <div>
              <p className="estado">No hay productos cargados.</p>
              <button type="button" className="gestion__boton" onClick={handleCargarEjemplo}>
                Cargar catálogo y equipo de ejemplo
              </button>
            </div>
          )}

          {!cargando && (
            <ul className="gestion__tabla">
              {productos.map((p) => (
                <li key={p.id} className="gestion__fila">
                  <img src={p.imagen} alt="" />
                  <div className="gestion__info">
                    <strong>{p.nombre}</strong>
                    <span>
                      {formatearPrecio(p.precio)} · Stock {p.stock}
                      {p.oferta && ' · En oferta'}
                    </span>
                  </div>
                  <div className="gestion__acciones">
                    <button type="button" onClick={() => setProductoAEditar(p)}>Editar</button>
                    <button type="button" className="gestion__eliminar" onClick={() => eliminar(p)}>
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FormularioProducto
          key={productoAEditar?.id ?? "nuevo"}
          productoAEditar={productoAEditar}
          onGuardado={handleGuardado}
          onCancelar={() => setProductoAEditar(null)}
        />
      </div>

      <Cupones />
    </section>
  )
}

export default Gestion
