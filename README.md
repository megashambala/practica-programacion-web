# practica-programacion-web StormLine Motors

Web de compra-venta de coches hecha para la práctica de Programación web.

## Estructura

- Raíz: frontend en HTML, Bootstrap y JavaScript (`*.html`, `js/`, `css/`, `img/`).
- `api/`: API en NestJS.
- `angular/`: versión del frontend en Angular.

## Frontend HTML

Abre `login.html` con Live Server.

Para usar la API del profesor (`https://practicaprogramacionweb.duckdns.org`). Para usar la API propia, hay que cambiar la línea 1 de `js/auth.js`:

```js
const API = "http://localhost:3000";
```

## API NestJS

```bash
cd api
npm install
cp .env.example .env
```

Rellena en `.env`:

- `MONGO_URI`: cadena de conexión a MongoDB, con la base de datos `stormline_ekaitz`.
- `JWT_SECRET`: una clave secreta cualquiera.

Arranca la API:

```bash
npm run start:dev
```

Documentación Swagger: http://localhost:3000/api

Usuario de prueba:

- Email: `test_20147@test.com`
- Contraseña: `secreto123`

## Angular

```bash
cd angular
npm install
npm start
```

Abre http://localhost:4200. Usa la API del profesor.
