import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase/config'
import { docsConId } from '../utils/helpers'
import TeamCard from '../components/Nosotros/TeamCard'
import './Nosotros.css'

function Nosotros() {
  const [equipo, setEquipo] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getDocs(query(collection(db, 'equipo'), orderBy('orden')))
      .then((snap) => setEquipo(docsConId(snap)))
      .catch(() => setError('No pudimos cargar el equipo. Probá recargar la página.'))
      .finally(() => setCargando(false))
  }, [])

  return (
    <section className="nosotros">
      <h1>Nosotros</h1>
      <p className="nosotros__intro">
        Somos un vivero online de Buenos Aires. Seleccionamos cada planta a mano
        y la enviamos con instrucciones de cuidado.
      </p>

      <h2>Nuestro equipo</h2>
      {cargando && <p className="estado">Cargando equipo…</p>}
      {error && <p className="estado estado--error">{error}</p>}
      {!cargando && !error && equipo.length === 0 && (
        <p className="estado">Todavía no hay integrantes cargados.</p>
      )}

      <div className="nosotros__cards">
        {equipo.map((persona) => (
          <TeamCard key={persona.id} nombre={persona.nombre} rol={persona.rol} foto={persona.foto} />
        ))}
      </div>
    </section>
  )
}

export default Nosotros
