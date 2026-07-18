# Landing page - TransVia Logistica

Landing page de una sola pagina para una empresa distribuidora, con cuatro
secciones navegables por scroll (Inicio, Nosotros, Servicios y Contacto) y un
formulario de solicitud de valoracion que guarda la solicitud en MongoDB y le
envia el resumen por correo al solicitante.

El contenido es ficticio y esta centralizado en `client/src/data/content.js`.

## Stack

| | |
|---|---|
| Front | React 19 + Vite + `@vitejs/plugin-react-swc`, Bootstrap 5 + react-bootstrap, react-icons |
| Back | Node.js + Express 5 (ESM), Mongoose 8, zod, Nodemailer, morgan |
| DB | MongoDB |

## Requisitos

- Node.js 20 o superior (se usa `--env-file`, nativo desde la 20)
- MongoDB corriendo en local (o una URI de Atlas)

## Puesta en marcha

Son tres terminales: MongoDB, el backend y el frontend.

```bash
# 1. MongoDB -- SIEMPRE PRIMERO, y se deja abierta esta terminal.
#    Si no esta arriba, el backend crashea con ECONNREFUSED 27017.
cd server
npm run mongo            # equivale a: mongod --dbpath C:/data/db

# 2. Backend (otra terminal)
cd server
npm install
cp .env.example .env     # y rellenar los valores (ver mas abajo)
npm run dev              # http://localhost:3000

# 3. Frontend (otra terminal)
cd client
npm install
npm run dev              # http://localhost:5173
```

MongoDB no esta registrado como servicio de Windows, asi que no arranca solo:
hay que levantarlo a mano cada vez y dejar esa terminal abierta mientras se
desarrolla. Si algun dia se quiere que arranque solo con Windows, se registra
como servicio desde una terminal de administrador:

```powershell
mongod --dbpath C:\data\db --logpath C:\data\mongod.log --install
net start MongoDB
```

### Configurar el correo

El envio usa Gmail por SMTP. En `server/.env`:

1. Activar la verificacion en 2 pasos en la cuenta de Gmail.
2. Generar una App Password en https://myaccount.google.com/apppasswords
3. Poner esa clave de 16 caracteres en `MAIL_PASS` y el correo en `MAIL_USER`.

Sin esas dos variables el servidor arranca igual y avisa por consola: las
solicitudes se siguen guardando en la base de datos, solo se omite el envio del
correo (la respuesta trae `correoEnviado: false` y el front muestra un mensaje
distinto). Para usar otro proveedor SMTP se pueden definir `MAIL_HOST` y
`MAIL_PORT`.

## Estructura

```
client/src/
  data/content.js        <- todo el texto de la pagina se edita aqui
  hooks/useScrollSpy.js  <- marca la seccion activa en el navbar
  api/valoraciones.api.js
  components/            <- Navbar, Hero, Nosotros, Servicios, Contacto, Footer
server/src/
  models/ schemas/ controllers/ routes/ middlewares/ libs/
  libs/mailer.js         <- transporter SMTP
  libs/templates.js      <- HTML del correo
```

## API

Todas las rutas empiezan con `/api`.

| Metodo | Ruta | Descripcion |
|---|---|---|
| POST | `/api/valoraciones` | Crea una solicitud, la guarda y envia el correo. `201` con `{ id, folio, correoEnviado }`, o `400` con `{ errores: [...] }` si la validacion falla. |
| GET | `/api/valoraciones` | Lista las solicitudes. Solo para revisar en local; **no dejar expuesta en produccion sin autenticacion**. |

En desarrollo el front pide a `/api/...` y el proxy de Vite lo reenvia al
servidor de Express, asi que no hay CORS de por medio. Para produccion hay que
definir `VITE_API_URL` en `client/.env.production` con la URL publica del
backend, y `CLIENT_ORIGIN` en el `.env` del server con la del front.

## Personalizar

- **Textos, servicios, datos de contacto**: `client/src/data/content.js`.
- **Iconos**: se escriben como texto (`"FaTruckFast"`) y se resuelven en
  `client/src/components/iconos.jsx`. Para usar uno nuevo hay que importarlo ahi
  y agregarlo al mapa `ICONOS`.
- **Colores**: las variables `--marca-azul`, `--marca-azul-claro` y
  `--marca-amarillo` al inicio de `client/src/index.css`.
- **Altura del navbar**: la variable `--navbar-alto` en `index.css`. Si se
  cambia, el `scroll-margin-top` de las secciones se ajusta solo.
- Si se agregan o quitan opciones del formulario, los `value` de
  `opcionesServicio` y `opcionesTipoCarga` en `content.js` tienen que coincidir
  con los `enum` de `server/src/models/valoracion.model.js`.
