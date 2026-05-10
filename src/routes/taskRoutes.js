const express = require('express');
const { body } = require('express-validator');
const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

const router = express.Router();

// Validaciones para crear/actualizar tareas
const taskValidation = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('El título es obligatorio')
        .isLength({ max: 100 })
        .withMessage('El título no puede exceder 100 caracteres'),
    body('description')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('La descripción no puede exceder 500 caracteres'),
    body('completed')
        .optional()
        .isBoolean()
        .withMessage('El campo completed debe ser un booleano')
];

// Rutas
router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', taskValidation, createTask);
router.put('/:id', taskValidation, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
