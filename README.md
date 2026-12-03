# Suppli · Backend API

**Suppli** es una plataforma web de gestión de proveedores para hostelería, desarrollada como Proyecto Intermodular del ciclo de **Desarrollo de Aplicaciones Web (DAW)**.

El objetivo es quitarle al encargado el papel de cuello de botella en las compras. Cualquier trabajador autorizado del local puede ver qué proveedor suministra cada producto, consultar sus días de reparto y lanzar pedidos sin supervisión constante. Así se sustituyen las libretas, las llamadas y los mensajes sueltos de WhatsApp por un registro digital, centralizado y auditable.

> **Estado actual:** este repositorio contiene **el backend (API REST)**, los **diagramas** y la **memoria** del proyecto. El frontend en React está en su propio repositorio: [Suppli-TFG-FRONTEND](https://github.com/JorgeSanchezGallego/Suppli-TFG-FRONTEND).

## Demo

La aplicación está desplegada:

| | URL |
|---|---|
| Aplicación (Vercel) | https://suppli-app.vercel.app |
| API (Render) | https://suppli-tfg-backend.onrender.com/api |

> La API está en el plan gratuito de Render, que se suspende tras unos 15 minutos sin uso. La primera petición después de ese tiempo puede tardar entre 30 y 60 segundos; las siguientes van normales. La raíz `/` responde `Route not found` a propósito: todas las rutas están bajo `/api`.

---

## Tecnologías

| Capa | Tecnología |
|---|---|
| Entorno de ejecución | Node.js |
| Framework HTTP | Express 5 |
| Base de datos | MongoDB + Mongoose |
| Autenticación | JSON Web Tokens (`jsonwebtoken`) |
| Cifrado de contraseñas | `bcrypt` |
| Subida de imágenes | Multer + Cloudinary (`multer-storage-cloudinary`): fotos de productos (carpeta `productos`) y de bares (carpeta `bares`) |
| Otros | `cors`, `dotenv`, `nodemon` (desarrollo) |

El proyecto completo sigue la arquitectura **MERN** (MongoDB, Express, React, Node.js).

---

## Estructura del proyecto

```
backend-api/
├── Diagramas/            # Diagramas de clases, casos de uso, estados, secuencia y Gantt
├── Insomnia-pruebas/     # Colección de Insomnia y capturas de las pruebas de cada endpoint
├── Memoria/              # Memoria del Proyecto Intermodular en PDF
├── src/
│   ├── config/           # Conexión a MongoDB (db.js) y Cloudinary (cloudinary.js)
│   ├── controllers/      # Lógica de cada recurso (usuarios, productos, pedidos, bares, proveedores)
│   ├── data/             # Datos que carga el seed (usuarios, bares, proveedores y productos)
│   ├── middlewares/      # Autenticación JWT, control de roles y subida de archivos
│   ├── models/           # Esquemas de Mongoose (Usuario, Bar, Proveedor, Producto, Pedido)
│   ├── routes/           # Definición de los endpoints
│   ├── seeds/            # Script que carga los datos (npm run seed)
│   └── utils/            # Generación/verificación de tokens y utilidades de Cloudinary
├── index.js              # Punto de entrada del servidor
├── .env.example          # Plantilla de variables de entorno
└── package.json          # Incluye un "overrides" de cloudinary (ver Despliegue en Render)
```

---

## Requisitos previos

- **Node.js** 20 o superior y **npm**
- Una base de datos **MongoDB**, ya sea local o en [MongoDB Atlas](https://www.mongodb.com/atlas)
- Una cuenta de **[Cloudinary](https://cloudinary.com/)** para subir fotos de productos y bares desde la app. Las fotos de los productos del seed ya están alojadas en Cloudinary y se ven sin configurar nada
- Opcional: **Insomnia** (o Postman) para probar los endpoints con la colección incluida

---

## Instalación

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/JorgeSanchezGallego/Suppli-TFG-BACKEND.git
   ```

   ```bash
   cd Suppli-TFG-BACKEND
   ```

2. **Instala las dependencias**

   ```bash
   npm install
   ```

3. **Configura las variables de entorno.** Copia la plantilla y rellena los valores (ver la sección siguiente):

   ```bash
   cp .env.example .env
   ```

---

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

| Variable | Obligatoria | Descripción |
|---|---|---|
| `PORT` | No | Puerto en el que se levanta el servidor. Por defecto `3000`. |
| `DB_URL` | Sí | Cadena de conexión a MongoDB (p. ej. `mongodb+srv://usuario:contraseña@cluster.mongodb.net/suppli`). |
| `JWT_SECRET` | Sí | Clave secreta para firmar y verificar los tokens JWT. Usa una cadena larga y aleatoria. |
| `CLOUDINARY_CLOUD_NAME` | Sí | Nombre de tu *cloud* en Cloudinary. |
| `CLOUDINARY_API_KEY` | Sí | API Key de Cloudinary. |
| `CLOUDINARY_API_SECRET` | Sí | API Secret de Cloudinary. |
| `CORS_ORIGINS` | No | Orígenes desde los que el navegador puede llamar a la API, separados por comas. Por defecto, el frontend de Vercel y `localhost:5173` y `localhost:4173`. |

Ejemplo (`.env.example`):

```env
PORT=3000
DB_URL=mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/suppli
JWT_SECRET=una_clave_secreta_larga_y_aleatoria
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
```

> El archivo `.env` está incluido en `.gitignore` y **nunca debe subirse al repositorio**.

---

## Ejecución

**Modo desarrollo** (recarga automática con nodemon):

```bash
npm run dev
```

**Modo producción:**

```bash
npm start
```

Si todo va bien, verás en consola:

```
Servidor corriendo en: http://localhost:3000
Conexión a Cloudinary exitosa
Conectado con éxito a la BBDD 🟢
```

### Despliegue en Render

La API está desplegada en Render (plan gratuito) desde la rama `main`, y cada cambio que se sube a esa rama se vuelve a desplegar solo. Para desplegarla en otra cuenta:

1. **MongoDB Atlas → Network Access:** permitir el acceso desde `0.0.0.0/0`. Render no tiene una IP fija en el plan gratuito, así que sin esto la API no puede conectar con la base de datos.
2. En Render, **New → Web Service** e importar este repositorio:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. En **Environment**, añadir `DB_URL`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` y `CLOUDINARY_API_SECRET` con los mismos valores del `.env`. `PORT` no hay que ponerla: la asigna Render y el servidor ya la lee.
4. Para comprobar que funciona, abrir `https://<tu-servicio>.onrender.com/api/productos`: tiene que responder «No autorizado», porque la ruta pide sesión. En los logs de Render tiene que aparecer «Conectado con éxito a la BBDD 🟢».

> **Sobre el `overrides` del `package.json`.** `multer-storage-cloudinary` declara compatibilidad solo con `cloudinary` 1.x, mientras que el proyecto usa la 2.x. En una instalación limpia, como la de Render, `npm install` se detiene por ese conflicto. El `overrides` hace que esa librería use la misma `cloudinary` del proyecto, con la que la subida de fotos funciona correctamente. No hay que quitarlo.

> **CORS:** el navegador solo puede llamar a la API desde los orígenes permitidos: `https://suppli-app.vercel.app` y los servidores locales de Vite (`http://localhost:5173` y `http://localhost:4173`). Para cambiar la lista sin tocar el código, define `CORS_ORIGINS` con los orígenes separados por comas (por ejemplo, si despliegas el frontend en otro dominio). Las peticiones que no vienen de un navegador, como las de Insomnia o curl, no usan CORS y siguen funcionando.

### Datos de prueba (seed)

Los datos **no están en el repositorio, sino en la base de datos** a la que apunta `DB_URL`. Al clonar el proyecto hay dos opciones:

- **Base de datos propia (vacía):** pon su cadena de conexión en `DB_URL` y carga los datos una vez con el seed.
- **Base de datos que ya tiene los datos cargados** (por ejemplo, con el `.env` del autor): no hay que ejecutar nada, basta con arrancar el servidor. En MongoDB Atlas, la IP desde la que te conectas tiene que estar permitida en *Network Access*.

Para cargar los datos:

```bash
npm run seed
```

> ⚠️ El seed **vacía** las colecciones de usuarios, bares, proveedores, productos y pedidos de la base de datos indicada en `DB_URL` antes de insertar los datos. Todo lo que se haya creado desde la app (usuarios, locales, pedidos…) se pierde. **No lo ejecutes nunca sobre la base de datos de producción.**

> Si tienes una base de datos creada antes de que los bares admitieran varios encargados (campo `encargado` en lugar de `encargados`), puedes convertirla sin perder datos con `npm run migrar:encargados` ([`src/seeds/migrarEncargados.js`](src/seeds/migrarEncargados.js)).

Los datos están en [`src/data/`](src/data) y el script en [`src/seeds/seed.js`](src/seeds/seed.js). Se crean:

- **4 proveedores reales** con los que trabajan los locales, con su catálogo sacado de sus facturas: precios sin IVA (con los descuentos habituales aplicados), medida por caja o por unidad, stock óptimo calculado con los pedidos de un mes y foto de cada producto alojada en Cloudinary. Los teléfonos de contacto son inventados.

  | Proveedor | Contacto | Reparto | Productos |
  |---|---|---|---|
  | Cafés Tavira | Sergio Molina | martes y viernes | 8 (cafetería) |
  | Exclusivas Ramírez | Javier Ortiz | lunes a sábado | 15 (refrescos, cervezas, vinos y alimentación) |
  | Comercial Tabarca | Marta Ruiz | lunes a viernes | 3 (aguas y tónica) |
  | Distribuciones Guillén | Iván Castro | lunes a viernes | 8 (vinos, licores y jamón) |

- **3 bares:** *Kiosko Gómiz*, *Noray* y *Soho Parc*.
- **Ningún pedido.** El historial empieza vacío; los pedidos se crean desde la app o con `POST /api/pedidos`.
- **10 usuarios**, todos con la contraseña `Prueba1234`:

| Correo | Rol | Detalle |
|---|---|---|
| `encargado1@suppli.test` | Encargado | Encargado de *Kiosko Gómiz* y *Noray* (este último, compartido) |
| `encargado2@suppli.test` | Encargado | Encargado de *Soho Parc* y *Noray* (compartido con `encargado1`) |
| `empleado1@suppli.test` | Empleado | Trabaja en *Kiosko Gómiz* y *Noray* |
| `empleado2@suppli.test` | Empleado | Trabaja en *Kiosko Gómiz* |
| `empleado3@suppli.test` | Empleado | Trabaja en *Soho Parc* |
| `empleado4@suppli.test` | Empleado | Sin bar asignado |
| `proveedor1@suppli.test` | Proveedor | Empresa *Cafés Tavira* |
| `proveedor2@suppli.test` | Proveedor | Empresa *Exclusivas Ramírez* |
| `proveedor3@suppli.test` | Proveedor | Empresa *Comercial Tabarca* |
| `proveedor4@suppli.test` | Proveedor | Empresa *Distribuciones Guillén* |

> **Nota:** todo el mundo se registra con rol `empleado` y sin bar (si el cuerpo trae `role`, `proveedor` o `bares`, se ignoran). El **primer encargado** hay que crearlo a mano: se registra como cualquier usuario y después se le cambia el `role` a `encargado` en la base de datos (con MongoDB Compass, Atlas o `mongosh`). A partir de ahí, un encargado puede crear bares, asignarles empleados y crear proveedores y convertir a otros usuarios en encargados o proveedores.

---

## Modelo de datos

| Modelo | Campos principales |
|---|---|
| **Usuario** | `nombre`, `apellidos`, `bares` (lista de ref. Bar; bares en los que trabaja un empleado, los asigna el encargado), `proveedor` (ref. Proveedor; obligatorio solo para el rol `proveedor`), `fechaNacimiento`, `residencia`, `correo` (único), `contraseña` (hash bcrypt, mín. 8 caracteres), `telefono`, `role` (`encargado` · `empleado` · `proveedor`) |
| **Bar** | `nombre`, `ubicacion` (no se puede modificar), `encargados` (lista de ref. Usuario; al menos uno; quien crea el bar es el primero y puede añadir a otros encargados), `imagen` (URL de Cloudinary, opcional) |
| **Proveedor** | `nombre_empresa`, `nombre_persona`, `telefono`, `dias_reparto` |
| **Producto** | `proveedor` (ref. Proveedor), `nombre`, `precio`, `medida`, `stock_optimo_invierno`, `stock_optimo_verano`, `categoria`, `imagen` (URL de Cloudinary) |
| **Pedido** | `proveedor`, `bar`, `usuario`, `fecha_pedido`, `estado` (`pendiente` · `entregado`), `productos[]`, `total` |

**Pedidos inmutables:** al crear un pedido, el servidor copia el **nombre** y el **precio unitario** de cada producto en ese momento y calcula el total él mismo. Si después cambia el precio en el catálogo, el historial sigue mostrando el precio original.

---

## Autenticación y roles

- Las contraseñas se guardan cifradas con **bcrypt** (hook `pre('save')` del modelo Usuario).
- Al hacer login, el servidor devuelve un **token JWT** con validez de **1 día**.
- Las rutas protegidas necesitan la cabecera:

  ```
  Authorization: Bearer <token>
  ```

- El middleware `isAuth` verifica el token y carga el usuario. Después, `esEmpleado`, `esEncargado` y `esProveedor` comprueban el rol y devuelven `403` si no tiene permiso.

---

## Endpoints

URL base: `http://localhost:3000/api`

### Usuarios — `/api/usuarios`

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/registro` | Público | Registra un nuevo usuario (siempre con rol `empleado`) |
| POST | `/login` | Público | Inicia sesión y devuelve `{ user, token }` |
| GET | `/yo` | Cualquier usuario autenticado | Devuelve los datos actualizados del usuario que ha iniciado sesión (sin contraseña, con sus bares, su empresa si es proveedor y, si es encargado, `baresGestionados` con los bares que gestiona). El frontend lo usa para refrescar la sesión, por ejemplo cuando un encargado acaba de añadir al empleado a un bar |
| GET | `/?nombre=<texto>&role=<rol>` | Encargado | Lista todos los usuarios con sus bares (y, en los encargados, `baresGestionados`: los bares de los que son encargados); filtros opcionales: `nombre` (nombre o apellidos) y `role` |
| PATCH | `/:id/rol` | Encargado | Cambia el rol de un usuario (`{ "role": "encargado" }`; para `proveedor` hay que añadir `"proveedor": "<id_proveedor>"`) |

Reglas al cambiar el rol:
- Un encargado no puede cambiar su propio rol.
- Un encargado que es el **único** encargado de algún bar no puede dejar de ser encargado (habría que añadir otro encargado o borrar el bar). Si solo comparte bares con otros encargados, deja de ser encargado de ellos.
- Al pasar a `encargado` o `proveedor`, el usuario deja de pertenecer a los bares en los que trabajaba como empleado.
- Al dejar de ser `proveedor`, se desvincula de su empresa proveedora.

### Productos — `/api/productos`

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/` | Empleado / Encargado / Proveedor | Lista los productos (con el nombre de su proveedor) |
| GET | `/buscar/nombre/:nombre` | Empleado / Encargado / Proveedor | Busca productos por nombre |
| GET | `/buscar/categoria/:categoria` | Empleado / Encargado / Proveedor | Busca productos por categoría |
| GET | `/buscar/proveedor/:nombre` | Empleado / Encargado / Proveedor | Busca productos por el nombre de la empresa proveedora |
| POST | `/` | Proveedor / Encargado | Crea un producto (`multipart/form-data`, imagen obligatoria en el campo `imagen`) |
| PATCH | `/:id` | Proveedor / Encargado | Actualiza un producto (admite nueva `imagen`; la antigua se borra de Cloudinary) |
| DELETE | `/:id` | Proveedor / Encargado | Elimina un producto y su imagen |

Un usuario **proveedor** solo ve, crea, edita y borra los productos de su propia empresa: los productos que crea se asignan siempre a su proveedor y no puede pasarlos a otro. Para él, los productos de otras empresas no existen (`404`). El **encargado** puede gestionar cualquier producto, pero al crearlo tiene que indicar un `proveedor` existente.

### Pedidos — `/api/pedidos`

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/` | Empleado / Encargado | Crea un pedido para uno de los bares del usuario (campo `bar`): el empleado, para los bares en los que trabaja; el encargado, para los que gestiona |
| GET | `/historial` | Empleado / Encargado / Proveedor | Historial de pedidos, con el bar, el proveedor y quién lo hizo: el encargado ve los de todos sus bares y el empleado los de los bares en los que trabaja (los dos pueden filtrar uno con `?bar=<id>`); el proveedor ve los que ha recibido su empresa |
| PATCH | `/:id/estado` | Empleado / Encargado | Marca el pedido como entregado (`{ "estado": "entregado" }`) |
| DELETE | `/:id` | Empleado / Encargado | Borra un pedido: el encargado, cualquiera de sus bares; el empleado, solo los que ha hecho él y mientras sigan pendientes |

Ejemplo de cuerpo para crear un pedido:

```json
{
  "proveedor": "<id_proveedor>",
  "bar": "<id_bar>",
  "productos": [
    { "producto": "<id_producto>", "cantidad": 3 },
    { "producto": "<id_producto>", "cantidad": 1 }
  ]
}
```

**Estados del pedido.** Todo pedido se crea como `pendiente` y solo puede pasar a `entregado` cuando llega la mercancía al local. Pueden marcarlo el **encargado del bar** o **cualquier empleado de ese bar**. Un pedido `entregado` ya no se puede modificar, y no se puede volver a `pendiente`.

Si el usuario no tiene relación con el pedido (no es de su bar), la API responde `404`, como si no existiera. Cualquier otro estado distinto de `entregado` devuelve `400`.

### Proveedores — `/api/proveedores`

Los proveedores son comunes a todos los bares.

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/?nombre=<texto>` | Cualquier usuario autenticado | Lista los proveedores; `nombre` (opcional) filtra por nombre de empresa. Un proveedor solo recibe su propia empresa |
| GET | `/:id` | Cualquier usuario autenticado | Ver un proveedor (un proveedor solo puede ver su propia empresa) |
| POST | `/` | Encargado | Crea un proveedor (`nombre_empresa`, `nombre_persona`, `telefono`, `dias_reparto`) |
| PATCH | `/:id` | Encargado / Proveedor de esa empresa | Edita los datos del proveedor; un usuario proveedor solo puede editar el suyo |
| DELETE | `/:id` | Encargado | Borra el proveedor en cascada: sus productos y sus pedidos se eliminan, y sus usuarios pasan a ser empleados |

### Bares — `/api/bares`

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/` | Encargado | Crea un bar (`nombre`, `ubicacion` y, opcionalmente, una foto en el campo `imagen` con `multipart/form-data`); quien lo crea queda como su primer encargado |
| GET | `/` | Encargado | Lista los bares en los que el usuario es uno de los encargados, con los datos de todos sus encargados |
| PATCH | `/:id` | Encargado del bar | Cambia el nombre del bar, su foto (`imagen`, la anterior se borra de Cloudinary) o las dos cosas; la ubicación no se puede modificar |
| DELETE | `/:id` | Encargado del bar | Borra el bar, sus pedidos y su foto de Cloudinary, y lo quita de sus empleados |
| GET | `/:id/pedidos` | Encargado del bar | Pedidos de un bar |
| GET | `/:id/empleados` | Encargado del bar | Empleados de un bar |
| POST | `/:id/empleados` | Encargado del bar | Añade un empleado al bar (`{ "usuarioId": "<id>" }`) |
| DELETE | `/:id/empleados/:usuarioId` | Encargado del bar | Quita un empleado del bar |
| POST | `/:id/encargados` | Encargado del bar | Añade otro encargado al bar (`{ "usuarioId": "<id>" }`; tiene que tener rol `encargado`) |
| DELETE | `/:id/encargados/:usuarioId` | Encargado del bar | Quita a un encargado del bar, también a uno mismo para dejar de gestionarlo. Un bar no puede quedarse sin encargados |

**Varios encargados por bar.** Un bar puede tener varios encargados (por ejemplo, uno de mañana y otro de tarde) y todos tienen los mismos permisos sobre él: empleados, nombre, foto, pedidos y borrarlo. Todas las rutas con `/:id` comprueban que el usuario autenticado es uno de los encargados del bar; si no, devuelven `403`.

Cualquier ruta que no exista devuelve `404 { "error": "Route not found" }`.

---

## Pruebas con Insomnia

En [`Insomnia-pruebas/PruebasEndpoints.yaml`](Insomnia-pruebas/PruebasEndpoints.yaml) está la colección con las peticiones de todos los endpoints, organizadas en carpetas (Usuarios, Pedidos, Proveedores, Productos y Bares). Dentro de cada una hay una subcarpeta de **pruebas denegadas** (*Peticiones Denegadas*, *Pedidos Denegados*, *Proveedores Denegados*, *Productos Denegados* y *Bares Denegados*) con peticiones que la API debe rechazar: datos que faltan o no son válidos, falta de permisos y recursos de otro usuario. Están resumidas en [Pruebas denegadas](#pruebas-denegadas).

### 1. Preparar los datos

Con el `.env` configurado, carga los datos de prueba y arranca el servidor:

```bash
npm run seed
```

```bash
npm run dev
```

### 2. Importar la colección

En Insomnia: **Import** (o *Create → Import*) y selecciona el archivo `PruebasEndpoints.yaml`. También se puede importar en Postman.

### 3. Iniciar sesión y usar el token

Los tokens que trae la colección **ya han caducado** (duran 1 día), así que hay que iniciar sesión y sustituirlos:

1. Ejecuta **Usuarios → Login encargado** (o cualquier login) con uno de los usuarios de prueba. Los correos, el rol de cada uno y la contraseña están en la tabla de [Datos de prueba (seed)](#datos-de-prueba-seed) y en [`src/data/usuarios.js`](src/data/usuarios.js).
2. Copia el `token` de la respuesta.
3. En la petición que quieras probar, abre la pestaña **Auth → Bearer Token** y pega el token.

Cada endpoint necesita un rol concreto (ver la columna *Acceso* de las tablas de [Endpoints](#endpoints)). Por ejemplo:

| Para probar… | Inicia sesión con |
|---|---|
| Bares, cambiar roles, buscar usuarios, crear o borrar proveedores | `encargado1@suppli.test` |
| Crear pedidos | `empleado1@suppli.test` |
| Historial de su empresa, gestionar sus productos | `proveedor1@suppli.test` |

### 4. Sustituir los IDs

Los IDs que aparecen en las URL y en los cuerpos de las peticiones son los de la base de datos con la que se hicieron las pruebas. Cada vez que se ejecuta el seed se generan IDs nuevos, así que hay que cogerlos de las respuestas de los listados:

| Necesitas el ID de… | Obtenlo con | Rol |
|---|---|---|
| Un usuario | `GET /api/usuarios?nombre=<nombre>` | Encargado |
| Un bar | `GET /api/bares` (o `user.bares` en la respuesta del login de un empleado) | Encargado / Empleado |
| Un proveedor | `GET /api/proveedores` | Cualquiera |
| Un producto | `GET /api/productos` | Cualquiera |
| Un pedido | `GET /api/pedidos/historial` | Encargado / Proveedor |

> El seed no crea pedidos. Antes de probar el historial, marcar un pedido como entregado o borrarlo, crea uno con **Pedidos → Crear pedido** (con `empleado1@suppli.test`).

### 5. Crear o editar productos con imagen

La petición **Productos → Crear Producto** usa un cuerpo *Multipart Form* con un archivo en el campo `imagen`. La ruta del archivo de la colección es la del equipo donde se hicieron las pruebas, así que hay que seleccionar una imagen propia (formatos permitidos: jpg, jpeg, png, gif y webp). Si Insomnia no puede leer el archivo, hay que permitir su carpeta en *Preferences → General → Security*.

> Las pruebas de borrar y de cambiar roles modifican los datos. Para volver a dejarlos como al principio, ejecuta otra vez `npm run seed`.

### Capturas de las pruebas

En [`Insomnia-pruebas/Capturas-Endpoints/`](Insomnia-pruebas/Capturas-Endpoints) hay una captura de la prueba de cada endpoint, con la petición y la respuesta obtenida:

**Usuarios**
- [Registro de usuario](Insomnia-pruebas/Capturas-Endpoints/Usuarios/RegistroDeUsuario.png) · [Registro duplicado](Insomnia-pruebas/Capturas-Endpoints/Usuarios/RegistroDuplicado.png)
- [Login](Insomnia-pruebas/Capturas-Endpoints/Usuarios/Login.png) · [Login fallido](Insomnia-pruebas/Capturas-Endpoints/Usuarios/LoginFallido.png)
- [Ver usuarios](Insomnia-pruebas/Capturas-Endpoints/Usuarios/VerUsuarios.png) · [por nombre](Insomnia-pruebas/Capturas-Endpoints/Usuarios/VerUsuariosPorNombre.png) · [por apellido](Insomnia-pruebas/Capturas-Endpoints/Usuarios/VerUsuariosPorApellido.png) · [por rol](Insomnia-pruebas/Capturas-Endpoints/Usuarios/VerUsuariosPorRole.png) · [por rol y nombre](Insomnia-pruebas/Capturas-Endpoints/Usuarios/VerUsuariosPorRoleyNombre.png)
- [Cambiar rol](Insomnia-pruebas/Capturas-Endpoints/Usuarios/CambiarRol.png)

**Pedidos**
- [Crear pedido](Insomnia-pruebas/Capturas-Endpoints/Pedidos/CrearPedido.png)
- [Ver pedidos](Insomnia-pruebas/Capturas-Endpoints/Pedidos/VerPedidos.png) · [por bar](Insomnia-pruebas/Capturas-Endpoints/Pedidos/VerPedidosPorBar.png)

**Proveedores**
- [Ver proveedores](Insomnia-pruebas/Capturas-Endpoints/Proveedor/VerProveedores.png) · [por nombre](Insomnia-pruebas/Capturas-Endpoints/Proveedor/VerProveedorPorNombre.png) · [por ID](Insomnia-pruebas/Capturas-Endpoints/Proveedor/VerProveedorPorID.png)
- [Crear proveedor](Insomnia-pruebas/Capturas-Endpoints/Proveedor/CrearProveedor.png) · [Editar proveedor](Insomnia-pruebas/Capturas-Endpoints/Proveedor/EditarProveedor.png) · [Borrar proveedor](Insomnia-pruebas/Capturas-Endpoints/Proveedor/BorrarProveedor.png)

**Productos**
- [Ver productos](Insomnia-pruebas/Capturas-Endpoints/Productos/VerProductos.png)
- [Buscar por nombre](Insomnia-pruebas/Capturas-Endpoints/Productos/BuscarPorNombre.png) · [por categoría](Insomnia-pruebas/Capturas-Endpoints/Productos/BuscarPorCategoria.png) · [por proveedor](Insomnia-pruebas/Capturas-Endpoints/Productos/BuscarPorProveedor.png)
- [Crear producto](Insomnia-pruebas/Capturas-Endpoints/Productos/CrearProducto.png) · [Editar producto](Insomnia-pruebas/Capturas-Endpoints/Productos/EditarProducto.png) · [Borrar producto](Insomnia-pruebas/Capturas-Endpoints/Productos/BorrarProducto.png)

**Bares**
- [Crear bar](Insomnia-pruebas/Capturas-Endpoints/Bar/CrearBar.png) · [Ver mis bares](Insomnia-pruebas/Capturas-Endpoints/Bar/VerBares.png) · [Borrar bar](Insomnia-pruebas/Capturas-Endpoints/Bar/BorrarBar.png)
- [Añadir empleado](Insomnia-pruebas/Capturas-Endpoints/Bar/AñadirEmpleadoBar.png) · [Quitar empleado](Insomnia-pruebas/Capturas-Endpoints/Bar/QuitarEmpleadoBar.png) · [Ver empleados](Insomnia-pruebas/Capturas-Endpoints/Bar/VerEmpleadosBar.png)
- [Ver pedidos del bar](Insomnia-pruebas/Capturas-Endpoints/Bar/VerPedidosBar.png)

### Pruebas denegadas

Estas pruebas comprueban que la API rechaza las peticiones incorrectas con el código y el mensaje adecuados. Ninguna modifica datos, así que se pueden repetir sin volver a ejecutar el seed. Las capturas están en la subcarpeta `Denegadas/` de cada recurso.

| Recurso | Prueba | Petición | Respuesta | Captura |
|---|---|---|---|---|
| Usuarios | Login con contraseña incorrecta | `POST /api/usuarios/login` | `401` Usuario o contraseña incorrectos | [Ver](Insomnia-pruebas/Capturas-Endpoints/Usuarios/Denegadas/LoginFallido.png) |
| Usuarios | Registro sin el campo `nombre` | `POST /api/usuarios/registro` | `400` error al registrar usuario (`nombre` es obligatorio) | [Ver](Insomnia-pruebas/Capturas-Endpoints/Usuarios/Denegadas/RegistroSinCampos.png) |
| Usuarios | Cambiar un rol sin ser encargado | `PATCH /api/usuarios/:id/rol` | `403` Solo los encargados pueden acceder a esta ruta | [Ver](Insomnia-pruebas/Capturas-Endpoints/Usuarios/Denegadas/ProhibidoCambioRole.png) |
| Pedidos | Pedido sin productos | `POST /api/pedidos` | `400` No se proporcionaron productos para el pedido | [Ver](Insomnia-pruebas/Capturas-Endpoints/Pedidos/Denegadas/PedidoVacio.png) |
| Pedidos | Pedido para un bar al que no pertenece el empleado | `POST /api/pedidos` | `403` No perteneces a ese bar | [Ver](Insomnia-pruebas/Capturas-Endpoints/Pedidos/Denegadas/PedidoAOtroBar.png) |
| Proveedores | ID con formato no válido | `GET /api/proveedores/123` | `400` ID de proveedor no válido | [Ver](Insomnia-pruebas/Capturas-Endpoints/Proveedor/Denegadas/ProveedorIDNovalido.png) |
| Proveedores | Un proveedor edita otra empresa | `PATCH /api/proveedores/:id` | `403` Solo puedes editar tu propio proveedor | [Ver](Insomnia-pruebas/Capturas-Endpoints/Proveedor/Denegadas/ProveedorEditaOtro.png) |
| Proveedores | Editar sin enviar ningún campo | `PATCH /api/proveedores/:id` | `400` No hay nada que actualizar | [Ver](Insomnia-pruebas/Capturas-Endpoints/Proveedor/Denegadas/EditarProveedorVacio.png) |
| Productos | Crear un producto sin imagen | `POST /api/productos` | `400` Se requiere una imagen para el producto | [Ver](Insomnia-pruebas/Capturas-Endpoints/Productos/Denegadas/ProductoSinImagen.png) |
| Productos | Crear un producto siendo empleado | `POST /api/productos` | `403` Roles permitidos: proveedor, encargado | [Ver](Insomnia-pruebas/Capturas-Endpoints/Productos/Denegadas/ProductoSinPermiso.png) |
| Bares | Renombrar un bar sin nombre | `PATCH /api/bares/:id` | `400` El campo nombre es obligatorio | [Ver](Insomnia-pruebas/Capturas-Endpoints/Bar/Denegadas/BarNombreObligatorio.png) |
| Bares | Añadir un empleado a un bar de otro encargado | `POST /api/bares/:id/empleados` | `403` No eres el encargado de este bar | [Ver](Insomnia-pruebas/Capturas-Endpoints/Bar/Denegadas/BarPermisosAñadir.png) |
| Bares | Añadir a un usuario que no es empleado | `POST /api/bares/:id/empleados` | `400` Solo se pueden añadir usuarios con rol empleado | [Ver](Insomnia-pruebas/Capturas-Endpoints/Bar/Denegadas/BaresNoEmpleados.png) |

---

## Diagramas

La carpeta [`Diagramas/`](Diagramas) contiene el diseño del proyecto:

- [Diagrama de clases](Diagramas/DiagramaDeClasesV3.png)
- [Diagrama de casos de uso](Diagramas/DiagramaDeCasosDeUsoV3.png)
- [Diagrama de estados](Diagramas/DiagramaDeEstadosV3.png)
- [Diagrama de secuencia](Diagramas/DiagramaDeSecuenciaV3.png)
- [Diagrama de Gantt](Diagramas/DiagramaGanttV3.png)

Son la versión 3, actualizada con el estado final del proyecto: varios encargados por bar, pedidos de encargados, borrado de pedidos, estados `pendiente` → `entregado` y envío por WhatsApp. El Gantt mantiene las fechas de la planificación del anteproyecto y marca qué fases están terminadas. Las versiones anteriores están en el historial de Git.

---

## Memoria

La carpeta [`Memoria/`](Memoria) contiene la [memoria del Proyecto Intermodular](Memoria/Memoria_Suppli.pdf) en PDF: análisis del sector y propuesta empresarial, requisitos, diseño, plan de trabajo y presupuesto, desarrollo, despliegue, manual de usuario y referencias.

---

## Próximos pasos

- [x] Frontend en **React** ([Suppli-TFG-FRONTEND](https://github.com/JorgeSanchezGallego/Suppli-TFG-FRONTEND)):
  - [x] Landing, página "Quiénes somos", login, registro y sesión con JWT
  - [x] Catálogo visual, carrito de compra e historial de pedidos
  - [x] Paneles del encargado y del proveedor, y gestión de proveedores
  - [x] Política de cookies
- [x] Envío del pedido al proveedor por **WhatsApp** (el frontend genera el enlace `wa.me` con el mensaje)
- [x] Gestión de **bares** desde la API (crear, renombrar, borrar y asignar empleados)
- [x] CRUD completo de **proveedores** desde la API
- [x] Gestión del **estado** de los pedidos (`pendiente` → `entregado`)
- [x] Seed con los **proveedores y productos reales** de los locales
- [x] **Despliegue** de la API en Render y del frontend en Vercel
- [x] CORS limitado al dominio del frontend en producción
- [ ] Más adelante: gestión de propinas y solicitud de días libres para el personal

---

## Autor

**Jorge Sánchez Gallego**: Proyecto Intermodular del ciclo de Desarrollo de Aplicaciones Web
Tutor: José Manuel Villar Ferradal
