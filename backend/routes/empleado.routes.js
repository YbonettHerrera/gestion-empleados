const express = require('express');
const router = express.Router();
const empleadoCtrl = require('../controllers/empleado.controller');

// GET /api/empleados
router.get('/', empleadoCtrl.getEmpleados);

// POST /api/empleados
router.post('/', empleadoCtrl.createEmpleado);

// GET /api/empleados/:id
router.get('/:id', empleadoCtrl.getEmpleado);

// PUT /api/empleados/:id
router.put('/:id', empleadoCtrl.updateEmpleado);

// DELETE /api/empleados/:id
router.delete('/:id', empleadoCtrl.deleteEmpleado);

module.exports = router;
