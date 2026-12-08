import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <section className="footer__empresa">
          <h2>Maceta Viva</h2>
          <address>
            Av. Corrientes 1234, CABA<br />
            Lunes a viernes de 9 a 18 h<br />
            <a href="mailto:contacto@macetaviva.com.ar">contacto@macetaviva.com.ar</a>
          </address>
        </section>
      </div>

      <p className="footer__legal">© 2026 Maceta Viva. Proyecto final.</p>
    </footer>
  )
}

export default Footer
