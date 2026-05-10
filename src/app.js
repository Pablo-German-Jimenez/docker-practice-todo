const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Middlewares
app.use(cors()); // Habilita CORS
app.use(express.json()); // Parser de JSON
app.use(express.urlencoded({ extended: true })); // Parser de URL-encoded

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        message: '🚀 API de TODO App',
        version: '1.0.0',
        endpoints: {
            tasks: '/api/tasks'
        }
    });
});

// Rutas de la API
app.use('/api/tasks', taskRoutes);

// Manejador de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada'
    });
});

// Middleware de manejo de errores (debe ir al final)
app.use(errorHandler);

module.exports = app;
