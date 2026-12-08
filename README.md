# Maceta Viva 🌱

Tienda online de plantas y macetas hecha con **React + Vite**, con **Firebase Firestore** como base de datos y **Firebase Authentication** para el inicio de sesión.

## Funcionalidades

- **Inicio**: productos en oferta (lee de Firestore los productos con `oferta: true`).
- **Productos**: catálogo completo. Cada card permite elegir cantidad (sin superar el stock) y agregar al carrito.
- **Carrito**: estado global con Context API (`CarritoContext`). Permite quitar productos y vaciar el carrito.
- **Nosotros**: info de la empresa y el equipo, leído de la colección `equipo` de Firestore.
- **Login / Registro**: con email y contraseña vía Firebase Authentication (`AuthContext`).
- **Gestión** (ruta protegida):
  - Listado de productos con botones **Editar** y **Eliminar**.
  - Formulario para **agregar** o **editar** productos, con validaciones (nombre obligatorio, precio > 0, stock entero ≥ 0, imagen obligatoria).
  - **Cupones**: crear y eliminar cupones de descuento.
  - Si la base está vacía, un botón carga el catálogo y el equipo de ejemplo (`public/productos.json` y `public/equipo.json`).
- **Perfil** (ruta protegida): muestra el usuario logueado y permite cerrar sesión.
- Indicadores de carga y mensajes de error en todas las lecturas y escrituras a Firestore.
- Diseño responsivo con `display: flex` y `flex-wrap: wrap`.

## Tecnologías

React 19 · Vite · React Router DOM · Firebase (Firestore + Authentication)

## Instalación y ejecución local

Requisitos: [Node.js](https://nodejs.org/) 20 o superior.

1. Clonar el repositorio e instalar dependencias:

   ```bash
   git clone <url-del-repo>
   cd maceta-viva-react
   npm install
   ```

2. Crear un proyecto en la [consola de Firebase](https://console.firebase.google.com/):
   - Agregar una **app web** y copiar su configuración.
   - En **Firestore Database**, crear la base de datos.
   - En **Authentication → Método de acceso**, habilitar **Correo electrónico/contraseña**.

3. Crear el archivo `.env.local` en la raíz del proyecto con los datos de la app web:

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

   Este archivo está en `.gitignore`, así que no se sube a GitHub.

4. Configurar las **reglas de Firestore** (Firestore → Reglas): lectura pública y escritura solo para usuarios logueados.

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{coleccion}/{id} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```

5. Levantar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abrir http://localhost:5173, registrarse en **Ingresar**, ir a **Gestión** y tocar **Cargar catálogo y equipo de ejemplo** para poblar la base.

## Scripts

| Comando           | Descripción                                |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor de desarrollo                     |
| `npm run build`   | Build de producción en `dist/`             |
| `npm run preview` | Sirve el build de producción localmente    |
| `npm run lint`    | Revisa el código con ESLint                |

## Estructura

```
src/
├── components/   Cart, Cupones, Footer, Header, Item, Layout, Nosotros, ProtectedRoute
├── context/      AuthContext y CarritoContext
├── firebase/     config.js (conexión a Firebase)
├── pages/        Gestion, Login, Nosotros, Perfil
├── App.jsx       Rutas
└── main.jsx      Providers y BrowserRouter
```

## Colecciones de Firestore

| Colección   | Campos                                                                     |
| ----------- | -------------------------------------------------------------------------- |
| `productos` | `nombre`, `categoria`, `descripcion`, `precio`, `stock`, `imagen`, `oferta` |
| `equipo`    | `nombre`, `rol`, `foto`, `orden`                                           |
| `cupones`   | `codigo`, `descuento`                                                      |

## Despliegue

Al usar `BrowserRouter`, el hosting tiene que redirigir todas las rutas a `index.html` (en Vercel y Netlify alcanza con una regla de *rewrite*; en Firebase Hosting, elegir "single-page app" en `firebase init`). Las variables de `.env.local` hay que cargarlas también en el panel del hosting.
