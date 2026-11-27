# Red de Bicicletas (con MongoDB)

## Evidencias en PDF

Puedes consultar las capturas y evidencias completas del proyecto en este documento:

[Ver evidencias en PDF](capturas.pdf)

Esta es la continuación del proyecto del módulo de **Node.js y Express**. La primera versión guardaba las bicicletas en memoria y se perdían al reiniciar el servidor. Ahora los datos se guardan en una base **MongoDB local** usando **Mongoose**, y además agregué tests con **Jasmine** para el modelo y para la API.

La app sigue mostrando un mapa de Tegucigalpa con un marcador por cada bicicleta, y una API para crearlas, verlas, actualizarlas y borrarlas.

## Tecnologías

- Node.js y Express
- Pug (vistas)
- Leaflet y OpenStreetMap (mapa)
- MongoDB (base local llamada `red_bicicletas`)
- Mongoose (conexión y modelo)
- Jasmine (tests)
- Postman (pruebas de la API)
- MongoDB Compass (para ver las colecciones y documentos)
- Nodemon, Git y GitHub

## Cómo correrlo

Primero tiene que estar corriendo MongoDB en la compu. En mi caso lo instalé con Homebrew en macOS:

```bash
brew services start mongodb-community
```

Después:

```bash
git clone https://github.com/SnakeFirts/red_bicicletas_mongo.git
cd red_bicicletas_mongo
npm install
npm start
```

Para desarrollo, con reinicio automático al guardar:

```bash
npm run devstart
```

La app abre en <http://localhost:3000>. Al arrancar, en la consola tiene que salir el mensaje `Conectado a MongoDB: mongodb://127.0.0.1:27017/red_bicicletas`. La base se crea sola cuando se guarda la primera bicicleta.

## Qué cambió respecto a la entrega anterior

- `models/bicicleta.js` ya no es un arreglo en memoria, ahora es un modelo de Mongoose con su esquema.
- El campo `id` pasó a llamarse `code`, porque Mongoose ya trae su propio `id` en cada documento y no quería que se mezclaran.
- Quité las dos bicis que venían escritas en el código. Ahora se crean con la API (por ejemplo desde Postman) y quedan guardadas en la base.
- Los controladores ahora son `async` porque Mongoose devuelve promesas.
- Si se intenta actualizar o borrar una bici que no existe, la API responde `404`.
- Agregué la carpeta `spec/` con los tests.

## Estructura del proyecto

| Archivo | Para qué sirve |
|---|---|
| `models/bicicleta.js` | Esquema y métodos del modelo con Mongoose |
| `controllers/api/bicicletaControllerAPI.js` | Lógica de cada endpoint |
| `routes/api/bicicletas.js` | Rutas de la API |
| `bin/www` | Arranca el servidor y conecta con MongoDB |
| `public/javascripts/mapa.js` | Crea el mapa, los marcadores y la lista lateral |
| `spec/models/bicicleta_test.spec.js` | Tests del modelo con persistencia |
| `spec/api/bicicleta_api_test.spec.js` | Tests de cada operación de la API |
| `postman/` | Colección de Postman exportada |
| `evidencias/` | Capturas de pantalla de las pruebas |

## El modelo

Cada bicicleta tiene estos campos:

- `code`: número que identifica la bici
- `color`
- `modelo`
- `ubicacion`: arreglo con `[latitud, longitud]`

Métodos que usé: `createInstance`, `allBicis`, `add`, `findByCode` y `removeByCode`.

## API

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/bicicletas` | Lista todas las bicicletas |
| POST | `/api/bicicletas/create` | Crea una bicicleta |
| PUT | `/api/bicicletas/update` | Actualiza una bicicleta por su `code` |
| DELETE | `/api/bicicletas/delete` | Elimina una bicicleta por su `code` |

Los datos van en el body como JSON. Para crear:

```json
{ "code": 1, "color": "rojo", "modelo": "urbana", "lat": 14.0723, "lng": -87.1921 }
```

Para actualizar se manda lo mismo con el `code` de una bici que ya exista. Para eliminar solo se manda el código:

```json
{ "code": 1 }
```

Respuestas: `200` al crear y actualizar, `204` (sin contenido) al eliminar, y `404` si el `code` no existe.

## Tests

```bash
npm test
```

Son 13 tests en total, 6 del modelo y 7 de la API. Todos pasan.

Los tests no usan la base `red_bicicletas`, usan otra llamada `testdb`, y limpian la colección después de cada test. Así no me borran las bicis que creo yo a mano. Para los tests de la API el servidor se levanta dentro del mismo test en el puerto 3001, entonces no hace falta tener la app corriendo aparte.

![npm test](evidencias/01_npm_test.png)

## Pruebas con Postman

Probé los cuatro endpoints con la colección **Red Bicicletas** (está exportada en `postman/`). Creé varias bicis con el POST, listé con el GET, cambié una con el PUT y la borré con el DELETE.

![Postman GET](evidencias/02_postman_get.png)
![Postman POST](evidencias/03_postman_post.png)
![Postman PUT](evidencias/04_postman_put.png)
![Postman DELETE](evidencias/05_postman_delete.png)

## MongoDB Compass

Desde Compass, conectado a `127.0.0.1:27017`, se ven las bases `red_bicicletas` (la de la app) y `testdb` (la de los tests), y los documentos que se crearon desde Postman.

![Compass bases](evidencias/06_compass_bases.png)
![Compass documentos](evidencias/07_compass_documentos.png)

## El mapa

El mapa y la lista lateral ahora se llenan con lo que hay guardado en Mongo.

![Mapa](evidencias/08_mapa.png)

## Notas

- Este proyecto está en un repositorio aparte del anterior (`red_bicicletas`) para no modificar la entrega pasada.
- Los `.DS_Store` de macOS ya están en el `.gitignore`.
