const express = require('express');
const router = express.Router();
const proyectoController = require('../controllers/proyectoControllers');

// Obtener todos los proyectos
router.get('/', proyectoController.getProyectos);

// Obtener un proyecto por ID
router.get('/:id', proyectoController.getProyectoById);

// Crear nuevo proyecto
router.post('/', proyectoController.createProyecto);

// Actualizar proyecto
router.put('/:id', proyectoController.updateProyecto);

// Eliminar proyecto
router.delete('/:id', proyectoController.deleteProyecto);

module.exports = router;