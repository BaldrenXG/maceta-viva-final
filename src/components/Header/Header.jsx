import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/">Maceta Viva</Link>
      <p className="header__tagline">
        Plantas de interior, suculentas y macetas con envío a todo el país.
      </p>
    </header>
  )
}

export default Header
