import { useEffect, useState } from 'react'
import { addDoc, collection, deleteDoc, doc, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { docsConId } from '../../utils/helpers'
import './Cupones.css'

function Cupones() {
  const [cupones, setCupones] = useState([])
  const [codigo, setCodigo] = useState('')
  const [descuento, setDescuento] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getDocs(collection(db, 'cupones'))
      .then((snap) => setCupones(docsConId(snap)))
      .catch(() => setError('No pudimos cargar los cupones.'))
      .finally(() => setCargando(false))
  }, [])

  const crear = async (e) => {
    e.preventDefault()
    const nuevo = { codigo: codigo.trim().toUpperCase(), descuento: Number(descuento) }

    if (!nuevo.codigo) return setError('El código es obligatorio.')
    if (!(nuevo.descuento > 0 && nuevo.descuento <= 100)) {
      return setError('El descuento debe estar entre 1 y 100.')
    }
    if (cupones.some((c) => c.codigo === nuevo.codigo)) return setError('Ese código ya existe.')

    setError('')
    try {
      const ref = await addDoc(collection(db, 'cupones'), nuevo)
      setCupones([...cupones, { id: ref.id, ...nuevo }])
      setCodigo('')
      setDescuento('')
    } catch {
      setError('No se pudo crear el cupón.')
    }
  }

  const eliminar = async (id) => {
    try {
      await deleteDoc(doc(db, 'cupones', id))
      setCupones(cupones.filter((c) => c.id !== id))
    } catch {
      setError('No se pudo eliminar el cupón.')
    }
  }

  return (
    <section className="cupones">
      <h2>Cupones de descuento</h2>

      <form className="cupones__form" onSubmit={crear} noValidate>
        <label>
          Código
          <input value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="Ej: VERANO10" />
        </label>
        <label>
          Descuento (%)
          <input type="number" min="1" max="100" value={descuento} onChange={(e) => setDescuento(e.target.value)} />
        </label>
        <button type="submit">Crear cupón</button>
      </form>

      {error && <p className="estado estado--error" role="alert">{error}</p>}
      {cargando && <p className="estado">Cargando cupones…</p>}
      {!cargando && cupones.length === 0 && <p className="estado">No hay cupones creados.</p>}

      <ul className="cupones__lista">
        {cupones.map((c) => (
          <li key={c.id}>
            <strong>{c.codigo}</strong> — {c.descuento}% off
            <button type="button" onClick={() => eliminar(c.id)} aria-label={`Eliminar cupón ${c.codigo}`}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Cupones
