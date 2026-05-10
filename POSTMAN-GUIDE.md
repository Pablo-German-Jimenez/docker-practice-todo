# 📮 Guía de Postman - TODO API

## 🚀 Importar la Colección

### Opción 1: Importar desde archivo

1. Abre Postman
2. Haz clic en **"Import"** (esquina superior izquierda)
3. Selecciona el archivo `TODO-API.postman_collection.json`
4. Haz clic en **"Import"**

### Opción 2: Arrastrar y soltar

1. Abre Postman
2. Arrastra el archivo `TODO-API.postman_collection.json` a la ventana de Postman
3. La colección se importará automáticamente

---

## 📋 Contenido de la Colección

La colección incluye **10 requests** organizados en 3 carpetas:

### 1. **Tasks** (7 endpoints)
- ✅ **Get All Tasks** - Obtener todas las tareas
- ✅ **Get Task By ID** - Obtener una tarea específica
- ✅ **Create Task** - Crear tarea completa
- ✅ **Create Task - Only Title** - Crear tarea solo con título
- ✅ **Update Task** - Actualizar tarea completa
- ✅ **Mark Task as Completed** - Marcar como completada
- ✅ **Delete Task** - Eliminar tarea

### 2. **Error Cases** (3 endpoints)
- ❌ **Create Task - Missing Title** - Prueba de validación
- ❌ **Get Task - Invalid ID** - Prueba de ID inválido
- ❌ **Get Task - Non-existent ID** - Prueba de tarea inexistente

### 3. **Welcome** (1 endpoint)
- 🏠 **Welcome** - Endpoint de bienvenida

---

## ⚙️ Variables de Entorno

La colección usa 2 variables:

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `base_url` | `http://localhost:3000` | URL base de la API |
| `task_id` | *(vacío)* | ID de tarea para operaciones específicas |

### Cómo usar las variables:

1. **base_url**: Ya está configurada, no necesitas cambiarla si tu servidor corre en el puerto 3000
2. **task_id**: Después de crear una tarea, copia su `_id` y pégalo en esta variable para usar en los endpoints de GET, PUT y DELETE

---

## 🎯 Flujo de Prueba Recomendado

### Paso 1: Verificar que la API está corriendo
```
GET Welcome
```
Deberías ver un mensaje de bienvenida con información de la API.

### Paso 2: Crear tu primera tarea
```
POST Create Task
```
Copia el `_id` de la respuesta.

### Paso 3: Configurar la variable task_id
1. Ve a la pestaña **"Variables"** de la colección
2. Pega el `_id` copiado en el campo `task_id` (Current value)
3. Guarda los cambios

### Paso 4: Probar los demás endpoints
Ahora puedes ejecutar:
- `GET Get Task By ID` - Ver la tarea que creaste
- `PUT Update Task` - Modificar la tarea
- `PUT Mark Task as Completed` - Marcarla como completada
- `GET Get All Tasks` - Ver todas las tareas
- `DELETE Delete Task` - Eliminar la tarea

### Paso 5: Probar casos de error
Ejecuta los requests de la carpeta **"Error Cases"** para ver cómo la API maneja errores.

---

## 💡 Tips y Trucos

### Tip 1: Crear múltiples tareas rápidamente
Ejecuta varias veces los endpoints de creación para tener datos de prueba.

### Tip 2: Ver el body de las respuestas
Postman te muestra automáticamente las respuestas en formato JSON con colores.

### Tip 3: Guardar respuestas
Puedes guardar ejemplos de respuestas haciendo clic en **"Save Response"** → **"Save as example"**

### Tip 4: Usar el Runner
1. Haz clic derecho en la colección
2. Selecciona **"Run collection"**
3. Ejecuta todos los tests automáticamente

### Tip 5: Cambiar el puerto
Si tu API corre en otro puerto, cambia la variable `base_url`:
```
http://localhost:OTRO_PUERTO
```

---

## 🔍 Ejemplos de Uso

### Crear una tarea simple
```json
{
    "title": "Aprender Node.js"
}
```

### Crear una tarea completa
```json
{
    "title": "Desarrollar API REST",
    "description": "Crear una API con Express y MongoDB",
    "completed": false
}
```

### Actualizar solo el estado
```json
{
    "completed": true
}
```

### Actualizar título y descripción
```json
{
    "title": "Nuevo título",
    "description": "Nueva descripción"
}
```

---

## ✅ Respuestas Esperadas

### Éxito (200/201)
```json
{
    "success": true,
    "data": {
        "_id": "...",
        "title": "...",
        "description": "...",
        "completed": false,
        "createdAt": "...",
        "updatedAt": "..."
    }
}
```

### Error de validación (400)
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

### Tarea no encontrada (404)
```json
{
    "success": false,
    "message": "Tarea no encontrada"
}
```

---

## 🆘 Solución de Problemas

### Error: "Could not get any response"
- ✅ Verifica que el servidor esté corriendo (`npm run dev`)
- ✅ Verifica que la URL sea correcta (`http://localhost:3000`)
- ✅ Verifica que MongoDB esté conectado

### Error: "Tarea no encontrada"
- ✅ Verifica que el `task_id` sea correcto
- ✅ Asegúrate de que la tarea exista (usa GET All Tasks)

### Error: "El título es obligatorio"
- ✅ Asegúrate de incluir el campo `title` en el body
- ✅ Verifica que el Content-Type sea `application/json`

---



