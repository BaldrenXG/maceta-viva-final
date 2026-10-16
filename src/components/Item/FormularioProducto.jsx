import { useState } from 'react'
import './FormularioProducto.css'

const estadoInicial = { id: '', nombre: '', precio: '', stock: '' }

async function subirImagen(archivo) {
  const formData = new FormData()
  formData.append('image', archivo)

  const respuesta = await fetch(
    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
    { method: 'POST', body: formData },
  )

  if (!respuesta.ok) {
    throw new Error('No se pudo subir la imagen a Imgbb.')
  }

  const resultado = await respuesta.json()
  return resultado.data.url
}

function FormularioProducto({ onGuardar }) {
  const [datos, setDatos] = useState(estadoInicial)
  const [imagen, setImagen] = useState(null)
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [claveInputArchivo, setClaveInputArchivo] = useState(0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
  }

  const handleImagen = (e) => {
    setImagen(e.target.files[0] || null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)

    try {
      console.log('Subiendo imagen a Imgbb...')
      const urlImagen = await subirImagen(imagen)
      console.log('Imagen subida con éxito.')
      console.log('URL:', urlImagen)

      const datosCompletos = { ...datos, urlImagen }
      console.log('Enviando los siguientes datos COMPLETOS a la API:', datosCompletos)

      
      const resultado = onGuardar({
        id: Number(datos.id),
        nombre: datos.nombre.trim(),
        categoria: 'Nuevo',
        descripcion: '',
        precio: Number(datos.precio),
        stock: Number(datos.stock),
        imagen: urlImagen,
      })

      if (resultado) {
        setError(resultado)
        return
      }

      setDatos(estadoInicial)
      setImagen(null)
      setClaveInputArchivo(claveInputArchivo + 1)
    } catch (err) {
      console.error(err)
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2 className="formulario__titulo">Agregar Nuevo Producto</h2>

      <label className="formulario__campo">
        Id:
        <input type="number" name="id" min="1" value={datos.id} onChange={handleChange} required />
      </label>

      <label className="formulario__campo">
        Nombre del Producto:
        <input type="text" name="nombre" placeholder="Ej: Cactus" value={datos.nombre} onChange={handleChange} required />
      </label>

      <label className="formulario__campo">
        Precio:
        <input type="number" name="precio" min="0" placeholder="Ej: 5000" value={datos.precio} onChange={handleChange} required />
      </label>

      <label className="formulario__campo">
        Stock:
        <input type="number" name="stock" min="0" placeholder="Ej: 5" value={datos.stock} onChange={handleChange} required />
      </label>

      <label className="formulario__campo">
        Imagen:
        <input key={claveInputArchivo} type="file" accept="image/*" onChange={handleImagen} required />
      </label>

      {error && <p className="formulario__error">{error}</p>}

      <button className="formulario__boton" type="submit" disabled={enviando}>
        {enviando ? 'Guardando…' : 'Guardar Producto'}
      </button>
    </form>
  )
}

export default FormularioProducto