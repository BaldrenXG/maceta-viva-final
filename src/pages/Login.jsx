import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../components/Item/FormularioProducto.css'

const mensajes = {
  'auth/email-already-in-use': 'Ese correo ya está registrado.',
  'auth/invalid-email': 'El correo no es válido.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/user-not-found': 'Correo o contraseña incorrectos.',
  'auth/wrong-password': 'Correo o contraseña incorrectos.',
}

function Login() {
  const { usuario, login, registro } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [esRegistro, setEsRegistro] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const destino = location.state?.desde || '/gestion'

  if (usuario) return <Navigate to={destino} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      await (esRegistro ? registro : login)(email.trim(), password)
      navigate(destino, { replace: true })
    } catch (err) {
      setError(mensajes[err.code] || 'No pudimos completar la operación. Intentá de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h1 className="formulario__titulo">{esRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h1>

      <label className="formulario__campo">
        Correo:
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
      </label>

      <label className="formulario__campo">
        Contraseña:
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={esRegistro ? 'new-password' : 'current-password'}
          minLength={6}
          required
        />
      </label>

      {error && <p className="formulario__error">{error}</p>}

      <button className="formulario__boton" type="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : esRegistro ? 'Registrarme' : 'Ingresar'}
      </button>

      <button type="button" className="formulario__link" onClick={() => { setEsRegistro(!esRegistro); setError('') }}>
        {esRegistro ? '¿Ya tenés cuenta? Iniciá sesión' : '¿No tenés cuenta? Registrate'}
      </button>
    </form>
  )
}

export default Login
