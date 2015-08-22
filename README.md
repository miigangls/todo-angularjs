# Mis Tareas — App de tareas con AngularJS

Lista de tareas hecha como SPA con **AngularJS 1.4**: agregar, marcar como hechas y eliminar tareas contra una API REST en **Node.js + Express** con **MySQL**.

## Stack

- **AngularJS 1.4** (CDN)
- **Node.js** + **Express 4.13**
- **MySQL 5.6**
- **Bootstrap 3.3** (CDN)
- **Docker** (opcional, para correrla hoy)

## Estructura

```
├── config/
│   └── db.js            # Pool de conexiones MySQL
├── routes/
│   └── tareas.js        # API REST de tareas (/api/tareas)
├── public/
│   ├── index.html       # SPA con AngularJS
│   ├── js/app.js        # Módulo y controlador
│   └── css/style.css
├── tareas.sql           # Dump de la base de datos (con datos de ejemplo)
├── server.js            # Servidor Express (estáticos + API)
└── package.json
```

## Configuración

```bash
cp .env.example .env
```

> Sin Docker usa `DB_HOST=127.0.0.1`. El dump `tareas.sql` sí va en el repo.

## Correr con Docker

```bash
docker compose up -d --build
```

| Servicio   | URL                     |
|------------|-------------------------|
| App        | http://localhost:8110/  |
| API        | http://localhost:8110/api/tareas |
| phpMyAdmin | http://localhost:8111/  |
| MySQL      | localhost:3323          |

## API

| Método | Ruta             | Descripción                |
|--------|------------------|----------------------------|
| GET    | /api/tareas      | Lista las tareas           |
| POST   | /api/tareas      | Crea una tarea             |
| PUT    | /api/tareas/:id  | Marca hecha / pendiente    |
| DELETE | /api/tareas/:id  | Elimina una tarea          |
