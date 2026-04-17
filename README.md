# Cabañas Management API

API REST para la administración de cabañas con reservas, inventario, clientes y pagos. Construida con Node.js, Express, Sequelize y MySQL/PostgreSQL, lista para desplegar en Railway, Render, Heroku o cualquier VPS con Docker.

## Características

- Autenticación y registro de usuarios con JWT y bcrypt
- CRUD de cabañas, reservas, pagos, clientes y usuarios
- Validación de disponibilidad y prevención de doble reserva
- Consulta de disponibilidad por rango de fechas
- Estructura modular (routes / controllers / models / services)
- Logger con Winston
- Health check en `/health` para Railway
- Soporte opcional para WhatsApp vía Twilio
- Tests de integración con Jest + Supertest
- Dockerfile y docker-compose.yml listos para usar

## Estructura del proyecto

```
cabañas-management-api/
├── package.json
├── server.js
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── railway.yml
├── README.md
├── config/
│   └── db.js
├── src/
│   ├── app.js
│   ├── index.js
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── services/
│   └── utils/
├── tests/
│   └── reservation.test.js
└── scripts/
    └── seed.js
```

## Requisitos

- Node.js 20+
- MySQL 8 o PostgreSQL 14+
- (Opcional) Docker y docker-compose

## Instalación local

```bash
git clone <tu-repo>
cd cabañas-management-api
cp .env.example .env
# edita .env con tus credenciales
npm install
npm run dev
```

## Levantar con Docker

```bash
docker-compose up --build
```

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `NODE_ENV` | `development` o `production` |
| `PORT` | Puerto del servidor (por defecto 3000) |
| `JWT_SECRET` | Secreto para firmar JWT |
| `DB_HOST` | Host de la base de datos |
| `DB_USER` | Usuario de DB |
| `DB_PASSWORD` | Password de DB |
| `DB_NAME` | Nombre de DB |
| `DB_PORT` | Puerto de DB (3306 MySQL, 5432 Postgres) |
| `DATABASE_URL` | Alternativa completa (Railway / Heroku) |
| `TWILIO_ACCOUNT_SID` | SID Twilio (opcional) |
| `TWILIO_AUTH_TOKEN` | Token Twilio (opcional) |
| `TWILIO_FROM_NUMBER` | Número origen WhatsApp (opcional) |

## Endpoints principales

### Auth
- `POST /api/auth/register` — registro de usuario
- `POST /api/auth/login` — login y retorno de JWT

### Cabañas
- `GET /api/cabanas` — listar
- `POST /api/cabanas` — crear
- `GET /api/cabanas/:id` — obtener
- `PUT /api/cabanas/:id` — actualizar

### Reservas
- `POST /api/reservas` — crear reserva (valida disponibilidad)
- `GET /api/reservas/availability?cabana_id=...&start=...&end=...` — disponibilidad
- `GET /api/reservas/usuario/:usuarioId` — reservas por usuario

### Pagos
- `POST /api/pagos` — registrar pago
- `GET /api/pagos` — listar pagos

### Usuarios
- `GET /api/usuarios` — listar
- `PUT /api/usuarios/:id/role` — actualizar rol

### Health
- `GET /health` — endpoint para healthcheck de Railway

## Tests

```bash
npm test
```

## Despliegue en Railway

1. Crea un proyecto nuevo en Railway y conecta el repo.
2. Añade el add-on de Postgres (o MySQL) — Railway inyecta `DATABASE_URL` automáticamente.
3. Configura las variables de entorno: `JWT_SECRET`, `NODE_ENV=production`, (Twilio si aplica).
4. Railway usará `npm ci` y `npm start` por defecto. El puerto se toma de `$PORT`.
5. Si usas Docker, Railway detectará el Dockerfile y construirá la imagen.

## Licencia

MIT
# cabanas-management-api
