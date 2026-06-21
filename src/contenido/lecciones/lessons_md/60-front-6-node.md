---
id: l-front-node
grupo: front
min: 14
titulo: Node, npm y Express: tu propia API en JavaScript
resumen: Qué es Node, cómo funciona npm y package.json, y cómo crear una API con Express: rutas, parámetros, JSON, validación, códigos de estado y variables de entorno.
practica: fe-11, fe-12, fe-13, fe-14
objetivos:
- Crear un proyecto de Node con npm y entender package.json.
- Escribir una API REST con Express que lea, cree y valide datos.
- Conectar tu frontend de React con tu API.
clave:
- Node ejecuta JavaScript en el servidor; npm instala librerías y ejecuta scripts.
- node_modules y .env nunca se suben a git.
- app.get/post/put/delete(ruta, (req, res) => ...) es el molde de toda la API.
- Valida todo lo que llega y responde el código correcto: 200, 201, 400, 404, 500.
---
## Node y npm
**Node.js** ejecuta JavaScript fuera del navegador. Instálalo desde nodejs.org (la versión **LTS**). Trae **npm**, el gestor de paquetes:

~~~
mkdir mi-api && cd mi-api
npm init -y              # crea package.json
npm install express      # descarga express en node_modules y lo apunta en package.json
node servidor.js         # ejecuta un archivo
~~~

| Archivo o carpeta | Qué es | ¿A git? |
| --- | --- | --- |
| `package.json` | Nombre, scripts y dependencias del proyecto. | Sí |
| `package-lock.json` | Las versiones exactas instaladas, para que todos tengan lo mismo. | Sí |
| `node_modules/` | Las librerías descargadas. Se recrea con npm install. | No (va en .gitignore) |
| `.env` | Secretos y configuración (claves, contraseña de la base de datos). | Nunca |

## Una API con Express
~~~
const express = require("express");
const app = express();
app.use(express.json());          // para leer cuerpos JSON en req.body

const tareas = [{ id: 1, texto: "Estudiar Node", hecha: false }];

app.get("/api/tareas", (req, res) => {
  res.json(tareas);
});

app.get("/api/tareas/:id", (req, res) => {
  const tarea = tareas.find((t) => t.id === Number(req.params.id));
  if (!tarea) return res.status(404).json({ error: "No encontrada" });
  res.json(tarea);
});

app.post("/api/tareas", (req, res) => {
  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: "Falta el texto" });
  const nueva = { id: tareas.length + 1, texto, hecha: false };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, () => console.log(`API en http://localhost:${PUERTO}`));
~~~

## Lo que trae cada petición
| Dónde | Ejemplo de URL o envío | Cómo se lee |
| --- | --- | --- |
| Parámetro de ruta | `/api/tareas/7` con la ruta `/api/tareas/:id` | `req.params.id` (texto: "7") |
| Query string | `/api/tareas?hecha=true` | `req.query.hecha` (texto: "true") |
| Cuerpo JSON | POST con `{"texto": "..."}` | `req.body.texto` (necesita express.json()) |
| Cabeceras | `Authorization: Bearer ...` | `req.headers.authorization` |

## Códigos de estado que usarás
| Código | Cuándo |
| --- | --- |
| 200 | Todo bien (lo pone Express por defecto). |
| 201 | Has creado algo (POST). |
| 400 | Los datos que llegan están mal. |
| 401 / 403 | No ha iniciado sesión / no tiene permiso. |
| 404 | No existe. |
| 500 | Error tuyo en el servidor. |

## Middleware
Un **middleware** es una función que se ejecuta antes de tus rutas: `app.use(express.json())` es uno. Puedes escribir los tuyos para registrar peticiones o comprobar la sesión:

~~~
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();                    // sigue hacia la ruta
});
~~~

## Variables de entorno
Las claves y contraseñas **nunca** se escriben en el código: se leen de `process.env`. En desarrollo se guardan en un archivo `.env` (que va en .gitignore). Node moderno lo carga con `node --env-file=.env servidor.js`.

## Conectar React con tu API
Desde React, con fetch, igual que en la lección de asincronía: `fetch("http://localhost:3000/api/tareas")`. Si frontend y API están en puertos distintos, el navegador bloquea la petición por **CORS**: en Express se permite con el paquete `cors` (`app.use(cors({ origin: "http://localhost:5173" }))`), indicando solo tu frontend.

## Siguiente paso: datos de verdad
El array se borra al reiniciar el servidor. En un proyecto real los datos van a una base de datos (PostgreSQL es la más pedida) con SQL, que ya practicas en la ruta SQL, o con un ORM como **Prisma**. Y prueba tu API con **Thunder Client** o **Postman**, o con curl desde el terminal.
