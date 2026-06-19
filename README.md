# Proyecto Módulo 3 — Biblioteca (Angular + Express + Redux)

Aplicación de búsqueda de libros compuesta por:

- **Backend**: webservice **Express** que expone un endpoint **GET** con **filtrado por querystring**.
- **Frontend**: aplicación **Angular** (standalone components) que consume el API mediante un **Service**, con **favoritos** persistidos en LocalStorage y una sección **"Leyendo ahora"** manejada con **Redux (NgRx)**.

---

## Estructura

```
ProyectoModulo3/
├── backend/                 # Webservice Express
│   ├── server.js            # GET /api/books?q=... (filtrado por querystring)
│   └── data/books.js        # Datos de ejemplo
└── frontend/                # App Angular
    └── src/app/
        ├── core/
        │   ├── config/app-settings.ts        # Variable de config (URL de Ngrok)
        │   ├── models/book.model.ts
        │   └── services/
        │       ├── books.service.ts          # Service que hace las solicitudes HTTP
        │       ├── settings.service.ts       # Nombre de usuario (LocalStorage)
        │       └── favorites.service.ts       # Favoritos (LocalStorage)
        ├── store/reading/                    # Store de Redux (NgRx)
        │   ├── reading.actions.ts            # action "Leer ahora"
        │   ├── reading.reducer.ts
        │   └── reading.selectors.ts          # select reactivo
        └── features/
            ├── home/         # Buscador + favoritos + lista "Leyendo ahora" (select)
            ├── favorites/    # Listado de favoritos + botón "Leer ahora" (dispatch)
            └── settings/     # Editar y persistir nombre de usuario
```

---

## Cómo ejecutar

### 1) Backend (Express)

```bash
cd backend
npm install
npm start
```

Queda disponible en `http://localhost:3000`.

Prueba el filtrado por querystring:

```
http://localhost:3000/api/books?q=marquez
```

### 2) Frontend (Angular)

```bash
cd frontend
npm install
npm start          # equivale a: ng serve
```

Abre `http://localhost:4200`.

---

## Configuración de la URL de Ngrok

La variable de configuración está en
[`frontend/src/app/core/config/app-settings.ts`](frontend/src/app/core/config/app-settings.ts):

```ts
export const AppSettings = {
  useNgrok: false,                                  // pon true para usar Ngrok
  ngrokUrl: 'https://tu-subdominio.ngrok-free.app', // URL que entrega Ngrok
  localApiUrl: 'http://localhost:3000'
};
```

Para exponer el backend con Ngrok:

```bash
ngrok http 3000
```

Copia la URL pública en `ngrokUrl` y cambia `useNgrok` a `true`. La app Angular
hará la conexión por HTTP al API de Express a través de ese túnel desde el
`BooksService` (los componentes nunca hacen HTTP directamente).

---

## Cumplimiento de requisitos

| Requisito | Dónde |
|---|---|
| App Express con GET y filtrado por querystring | `backend/server.js` (`/api/books?q=`) |
| Listado con formulario de búsqueda (caja + botón) que filtra | `features/home` |
| Variable de configuración con URL de Ngrok | `core/config/app-settings.ts` |
| Conexión HTTP desde un Service al API Express | `core/services/books.service.ts` |
| Service de Angular responsable del HTTP (no los componentes) | `core/services/books.service.ts` |
| Sección Settings que lee el usuario con LocalStorage | `features/settings` + `settings.service.ts` |
| Pantalla para editar el nombre y persistirlo | `features/settings` |
| Ícono para guardar como favorito en el listado | `features/home` (★/☆) |
| Favoritos listados en sección "Favoritos" | `features/favorites` |
| Botón "Leer ahora" que despacha una action a Redux | `features/favorites` → `readNow` action |
| Lista en la pantalla principal que se actualiza reactivamente con select del Store | `features/home` → `selectReadingItems` |

---

## Flujo de la sección "Leer ahora" (Redux)

1. En **Favoritos**, el botón **"Leer ahora"** despacha la action `readNow({ book })`.
2. El `readingReducer` agrega el libro al estado `reading.items`.
3. En **Inicio**, la lista **"Leyendo ahora"** usa `store.select(selectReadingItems)`
   y se actualiza **reactivamente** (con `async` pipe) sin recargar.
