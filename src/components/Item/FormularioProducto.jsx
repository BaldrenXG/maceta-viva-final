import { useState } from 'react'
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import './FormularioProducto.css'

const estadoInicial = {
  nombre: '',
  categoria: '',
  descripcion: '',
  precio: '',
  stock: '',
  imagen: '',
  oferta: false,
}

function validar(datos) {
  if (!datos.nombre.trim()) return 'El nombre es obligatorio.'
  if (!(Number(datos.precio) > 0)) return 'El precio debe ser mayor a 0.'
  if (!Number.isInteger(Number(datos.stock)) || Number(datos.stock) < 0) {
    return 'El stock debe ser un número entero mayor o igual a 0.'
  }
  if (!datos.imagen.trim()) return 'La imagen es obligatoria (URL o ruta local).'
  return null
}

function FormularioProducto({ productoAEditar, onGuardado, onCancelar }) {
  // Gestion le pasa una key distinta por producto, así el formulario se reinicia con sus datos
  const [datos, setDatos] = useState({ ...estadoInicial, ...productoAEditar })
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errorValidacion = validar(datos)
    if (errorValidacion) {
      setError(errorValidacion)
      return
    }

    const producto = {
      nombre: datos.nombre.trim(),
      categoria: datos.categoria.trim(),
      descripcion: datos.descripcion.trim(),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      imagen: datos.imagen.trim(),
      oferta: datos.oferta,
    }

    setError('')
    setEnviando(true)
    try {
      if (productoAEditar) {
        await updateDoc(doc(db, 'productos', productoAEditar.id), producto)
      } else {
        await addDoc(collection(db, 'productos'), producto)
      }
      setDatos(estadoInicial)
      onGuardado()
    } catch {
      setError('No se pudo guardar el producto. Intentá de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <h2 className="formulario__titulo">
        {productoAEditar ? 'Editar producto' : 'Agregar nuevo producto'}
      </h2>

      <label className="formulario__campo">
        Nombre:
        <input type="text" name="nombre" placeholder="Ej: Cactus" value={datos.nombre} onChange={handleChange} />
      </label>

      <label className="formulario__campo">
        Categoría:
        <input type="text" name="categoria" placeholder="Ej: Suculentas" value={datos.categoria} onChange={handleChange} />
      </label>

      <label className="formulario__campo">
        Descripción:
        <textarea name="descripcion" rows="3" value={datos.descripcion} onChange={handleChange} />
      </label>

      <label className="formulario__campo">
        Precio:
        <input type="number" name="precio" min="1" placeholder="Ej: 5000" value={datos.precio} onChange={handleChange} />
      </label>

      <label className="formulario__campo">
        Stock:
        <input type="number" name="stock" min="0" step="1" placeholder="Ej: 5" value={datos.stock} onChange={handleChange} />
      </label>

      <label className="formulario__campo">
        Imagen (URL o ruta local):
        <input
          type="text"
          name="imagen"
          placeholder="https://…/imagen.webp o /Images/Products/potus.jpg"
          value={datos.imagen}
          onChange={handleChange}
        />
      </label>

      <label className="formulario__check">
        <input type="checkbox" name="oferta" checked={datos.oferta} onChange={handleChange} />
        Producto en oferta (se muestra en Inicio)
      </label>

      {error && <p className="formulario__error" role="alert">{error}</p>}

      <button className="formulario__boton" type="submit" disabled={enviando}>
        {enviando ? 'Guardando…' : productoAEditar ? 'Guardar cambios' : 'Agregar producto'}
      </button>

      {productoAEditar && (
        <button type="button" className="formulario__link" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}
    </form>
  )
}

export default FormularioProducto
