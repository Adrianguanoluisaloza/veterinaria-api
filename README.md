# Veterinaria API 🐾

API RESTful para gestión de mascotas — Componente A

## Instalación

```bash
npm install
```

## Configurar .env

```
PORT=3000
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/veterinaria
```

## Ejecutar

```bash
node app.js
```

## Rutas de la API

| Método | Ruta            | Descripción              |
|--------|-----------------|--------------------------|
| GET    | /mascotas       | Obtener todas las mascotas |
| GET    | /mascotas/:id   | Obtener una mascota       |
| POST   | /mascotas       | Crear nueva mascota       |
| PUT    | /mascotas/:id   | Actualizar mascota        |
| DELETE | /mascotas/:id   | Eliminar mascota          |

## Stack

- Node.js + Express
- MongoDB Atlas + Mongoose
