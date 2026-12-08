// Formatea un número como precio en pesos argentinos, sin decimales: 5800 -> "$ 5.800"
export const formatearPrecio = (numero) =>
  numero.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  })

// Convierte el resultado de getDocs en un array de objetos con su id de Firestore
export const docsConId = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }))
