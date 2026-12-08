# Maceta Viva 🌱

Tienda online de plantas y macetas hecha con **React + Vite**, con **Firebase Firestore** como base de datos y **Firebase Authentication** para el inicio de sesión.

## Funcionalidades

- **Inicio**: productos en oferta (lee de Firestore los productos con `oferta: true`).
- **Productos**: catálogo completo. Cada card permite elegir cantidad (sin superar el stock) y agregar al carrito.
- **Carrito**: estado global con Context API (`CarritoContext`). Permite quitar productos y vaciar el carrito.
- **Nosotros**: info de la empresa y el equipo, leído de la colección `equipo` de Firestore.
- **Login / Registro**: con email y contraseña vía Firebase Authentication (`AuthContext`).
- **Roles**: `admin` y `usuario`. Todo el que se registra es `usuario`; el rol `admin` solo se otorga desde la consola de Firebase (ver [Roles](#roles)).
- **Gestión** (solo admin):
  - Listado de productos con botones **Editar** y **Eliminar**.
  - Formulario para **agregar** o **editar** productos, con validaciones (nombre obligatorio, precio > 0, stock entero ≥ 0, imagen obligatoria).
  - **Cupones**: crear y eliminar cupones de descuento.
  - Si la base está vacía, un botón carga el catálogo y el equipo de ejemplo (`public/productos.json` y `public/equipo.json`).
- **Perfil** (usuarios logueados): muestra el correo y el rol, y permite cerrar sesión.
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

4. Configurar las **reglas de Firestore** (Firestore → Reglas): todos pueden leer productos y equipo, solo los admin pueden escribir y ver cupones, y nadie puede darse el rol de admin desde la app.

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       function esAdmin() {
         return request.auth != null &&
           exists(/databases/$(database)/documents/admins/$(request.auth.uid));
       }

       match /admins/{uid} {
         allow read: if request.auth != null && request.auth.uid == uid;
         allow write: if false;
       }
       match /productos/{id} {
         allow read: if true;
         allow write: if esAdmin();
       }
       match /equipo/{id} {
         allow read: if true;
         allow write: if esAdmin();
       }
       match /cupones/{id} {
         allow read, write: if esAdmin();
       }
     }
   }
   ```

5. Levantar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abrir http://localhost:5173, registrarse en **Ingresar**, darse el rol de admin (ver [Roles](#roles)), ir a **Gestión** y tocar **Cargar catálogo y equipo de ejemplo** para poblar la base.

## Roles

| Rol       | Puede                                                           |
| --------- | --------------------------------------------------------------- |
| `usuario` | Ver productos, usar el carrito y ver su perfil                  |
| `admin`   | Todo lo anterior, más entrar a **Gestión** (productos y cupones) |

Un usuario es admin si existe un documento con su UID en la colección `admins`. Las reglas de Firestore no permiten crear ese documento desde la app, así que el rol solo se otorga desde la consola de Firebase:

1. En **Authentication → Usuarios**, copiar el **UID de usuario** de la cuenta.
2. En **Firestore Database**, crear (si no existe) la colección `admins` y agregar un documento cuyo **ID de documento** sea ese UID (no usar ID automático). Puede llevar un campo `email` como referencia.
3. El usuario tiene que cerrar sesión y volver a entrar para que se aplique.

Para quitar el rol, borrar ese documento.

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
├── utils/        helpers.js (formato de precios y lectura de documentos)
├── App.jsx       Rutas
└── main.jsx      Providers y BrowserRouter
```

## Colecciones de Firestore

| Colección   | Campos                                                                     |
| ----------- | -------------------------------------------------------------------------- |
| `productos` | `nombre`, `categoria`, `descripcion`, `precio`, `stock`, `imagen`, `oferta` |
| `equipo`    | `nombre`, `rol`, `foto`, `orden`                                           |
| `cupones`   | `codigo`, `descuento`                                                      |
| `admins`    | ID del documento = UID del admin (campos opcionales, por ej. `email`)      |

## Despliegue

Al usar `BrowserRouter`, el hosting tiene que redirigir todas las rutas a `index.html` (en Vercel y Netlify alcanza con una regla de *rewrite*; en Firebase Hosting, elegir "single-page app" en `firebase init`). Las variables de `.env.local` hay que cargarlas también en el panel del hosting.
