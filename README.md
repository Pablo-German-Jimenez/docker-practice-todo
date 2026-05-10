# 📝 TODO API REST

API REST completa para una aplicación de tareas (TODO) construida con Node.js, Express y MongoDB.

## 🚀 Características

- ✅ CRUD completo de tareas
- 🗄️ Persistencia de datos con MongoDB
- ✔️ Validación de datos con express-validator
- 🛡️ Manejo centralizado de errores
- 🌐 CORS habilitado
- 📦 Arquitectura modular y escalable

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **express-validator** - Validación de datos
- **dotenv** - Gestión de variables de entorno
- **cors** - Middleware CORS

## 📋 Prerequisitos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- [MongoDB](https://www.mongodb.com/) (local o cuenta en MongoDB Atlas)
- npm o yarn

## ⚙️ Instalación

### 1. Clonar o descargar el proyecto

```bash
cd TODO-APP
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:

```bash
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=tu_string_de_conexion_aqui
```

**Opciones para MongoDB:**

- **MongoDB Local:**
  ```
  MONGODB_URI=mongodb://localhost:27017/todo-app
  ```

- **MongoDB Atlas:**
  ```
  MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/todo-app
  ```

### 4. Iniciar la aplicación

**Modo desarrollo (con nodemon):**
```bash
npm run dev
```

**Modo producción:**
```bash
npm start
```

Si todo está correcto, verás en la consola:

```
✅ MongoDB conectado: <host>
🚀 Servidor corriendo en puerto 3000
📍 Entorno: development
```

## 📚 Documentación de la API

### Base URL

```
http://localhost:3000/api/tasks
```

### Endpoints

#### 1. Obtener todas las tareas

**GET** `/api/tasks`

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Completar proyecto",
      "description": "Finalizar la API REST de TODO",
      "completed": false,
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Revisar documentación",
      "description": "Leer el README completo",
      "completed": true,
      "createdAt": "2024-01-15T11:00:00.000Z",
      "updatedAt": "2024-01-15T11:30:00.000Z"
    }
  ]
}
```

---

#### 2. Obtener una tarea por ID

**GET** `/api/tasks/:id`

**Parámetros:**
- `id` - ID de la tarea (MongoDB ObjectId)

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Completar proyecto",
    "description": "Finalizar la API REST de TODO",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Respuesta error (404):**
```json
{
  "success": false,
  "message": "Tarea no encontrada"
}
```

**Respuesta error (400 - ID inválido):**
```json
{
  "success": false,
  "error": "ID de tarea inválido"
}
```

---

#### 3. Crear una nueva tarea

**POST** `/api/tasks`

**Body (JSON):**
```json
{
  "title": "Nueva tarea",
  "description": "Descripción opcional de la tarea",
  "completed": false
}
```

**Campos:**
- `title` (String, **requerido**) - Título de la tarea (máx. 100 caracteres)
- `description` (String, opcional) - Descripción de la tarea (máx. 500 caracteres)
- `completed` (Boolean, opcional) - Estado de la tarea (default: false)

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "title": "Nueva tarea",
    "description": "Descripción opcional de la tarea",
    "completed": false,
    "createdAt": "2024-01-15T12:00:00.000Z",
    "updatedAt": "2024-01-15T12:00:00.000Z"
  }
}
```

**Respuesta error (400 - Validación):**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "El título es obligatorio",
      "param": "title",
      "location": "body"
    }
  ]
}
```

---

#### 4. Actualizar una tarea

**PUT** `/api/tasks/:id`

**Parámetros:**
- `id` - ID de la tarea (MongoDB ObjectId)

**Body (JSON):**
```json
{
  "title": "Tarea actualizada",
  "description": "Nueva descripción",
  "completed": true
}
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Tarea actualizada",
    "description": "Nueva descripción",
    "completed": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T13:00:00.000Z"
  }
}
```

**Respuesta error (404):**
```json
{
  "success": false,
  "message": "Tarea no encontrada"
}
```

---

#### 5. Eliminar una tarea

**DELETE** `/api/tasks/:id`

**Parámetros:**
- `id` - ID de la tarea (MongoDB ObjectId)

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "message": "Tarea eliminada correctamente",
  "data": {}
}
```

**Respuesta error (404):**
```json
{
  "success": false,
  "message": "Tarea no encontrada"
}
```

---

### Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado exitosamente |
| 400 | Bad Request - Error de validación o parámetros inválidos |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error del servidor |

---

## 📁 Estructura del Proyecto

```
TODO-APP/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de MongoDB
│   ├── models/
│   │   └── Task.js              # Modelo de tarea (Mongoose)
│   ├── controllers/
│   │   └── taskController.js    # Lógica de negocio CRUD
│   ├── routes/
│   │   └── taskRoutes.js        # Definición de rutas
│   ├── middlewares/
│   │   └── errorHandler.js      # Manejo de errores
│   └── app.js                   # Configuración de Express
├── server.js                     # Punto de entrada
├── .env                          # Variables de entorno (no incluir en git)
├── .env.example                  # Plantilla de variables de entorno
├── .gitignore                    # Archivos ignorados por git
├── package.json                  # Dependencias y scripts
└── README.md                     # Documentación
```

---

## 🧪 Probar la API

### Opción 1: Usar la Colección de Postman (Recomendado)

Este proyecto incluye una colección de Postman lista para usar:

1. Importa el archivo `TODO-API.postman_collection.json` en Postman
2. La colección incluye todos los endpoints con ejemplos
3. Lee la guía completa en `POSTMAN-GUIDE.md`

### Opción 2: Otras herramientas

También puedes usar:

- **[Postman](https://www.postman.com/)** (manualmente)
- **[Insomnia](https://insomnia.rest/)**
- **cURL**
- **Thunder Client** (extensión de VS Code)

### Ejemplo con cURL:

**Crear una tarea:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Mi primera tarea","description":"Probar la API","completed":false}'
```

**Obtener todas las tareas:**
```bash
curl http://localhost:3000/api/tasks
```

---

## 👨‍💻 Autor

Desarrollado con ❤️ para aprender DOCKER.
