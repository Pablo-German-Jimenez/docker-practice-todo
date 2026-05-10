const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // Log del error para debugging
    console.error(err);

    // Error de validación de Mongoose
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val => val.message);
        error.message = message;
        return res.status(400).json({
            success: false,
            error: message
        });
    }

    // Error de CastError de Mongoose (ID inválido)
    if (err.name === 'CastError') {
        const message = 'ID de tarea inválido';
        return res.status(400).json({
            success: false,
            error: message
        });
    }

    // Error de duplicado (código 11000)
    if (err.code === 11000) {
        const message = 'Valor duplicado encontrado';
        return res.status(400).json({
            success: false,
            error: message
        });
    }

    // Error por defecto
    res.status(error.statusCode || 500).json({
        success: false,
        error: error.message || 'Error del servidor'
    });
};

module.exports = errorHandler;
