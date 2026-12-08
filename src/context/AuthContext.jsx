import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

const AuthContext = createContext()

// Un usuario es admin si existe el documento admins/{uid} en Firestore.
// Ese documento solo se crea desde la consola de Firebase (las reglas impiden escribirlo desde la app).
async function consultarEsAdmin(uid) {
  try {
    return (await getDoc(doc(db, 'admins', uid))).exists()
  } catch {
    return false
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [esAdmin, setEsAdmin] = useState(false)
  // true hasta que Firebase responde si hay sesión y qué rol tiene, así las rutas protegidas no redirigen antes de tiempo
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCargando(true)
      setEsAdmin(user ? await consultarEsAdmin(user.uid) : false)
      setUsuario(user)
      setCargando(false)
    })
    return unsubscribe
  }, [])

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password)
  const registro = (email, password) => createUserWithEmailAndPassword(auth, email, password)
  const logout = () => signOut(auth)

  const rol = esAdmin ? 'admin' : 'usuario'

  return (
    <AuthContext.Provider value={{ usuario, esAdmin, rol, cargando, login, registro, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
