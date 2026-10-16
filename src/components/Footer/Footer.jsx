import TeamCard from './TeamCard'
import './Footer.css'

const equipo = [
  { id: 1, nombre: 'Lucas Gómez', rol: 'Fundador del proyecto', foto: '/Images/Team/lucas.jpg' },
  { id: 2, nombre: 'Ana Pérez', rol: 'Desarrolladora frontend', foto: '/Images/Team/ana.jpg' },
  { id: 3, nombre: 'Sofía Díaz', rol: 'Atención al cliente', foto: '/Images/Team/laura.jpg' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <section className="footer__empresa" id="nosotros">
          <h2>Maceta Viva</h2>
          <p>
            Somos un vivero online de Buenos Aires. Seleccionamos cada planta a mano
            y la enviamos con instrucciones de cuidado.
          </p>
          <address>
            Av. Corrientes 1234, CABA<br />
            Lunes a viernes de 9 a 18 h<br />
            <a href="mailto:contacto@macetaviva.com.ar">contacto@macetaviva.com.ar</a>
          </address>
        </section>

        <section className="footer__equipo" id="equipo">
          <h2>Nuestro equipo</h2>
          <div className="footer__cards">
            {equipo.map((persona) => (
              <TeamCard
                key={persona.id}
                nombre={persona.nombre}
                rol={persona.rol}
                foto={persona.foto}
              />
            ))}
          </div>
        </section>
      </div>

      <p className="footer__legal">© 2026 Maceta Viva. Proyecto de pre-entrega.</p>
    </footer>
  )
}

export default Footer
