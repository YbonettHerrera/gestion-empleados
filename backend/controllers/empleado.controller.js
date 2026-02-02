/**
 * Controlador de Empleados
 * Maneja la lógica CRUD
 */

const Empleado = require('../models/empleado');
const empleadoCtrl = {};

// OBTENER TODOS
empleadoCtrl.getEmpleados = async (req, res) => {
  try {
    const empleados = await Empleado.find()
      .sort({ fecha_contratacion: -1 }); 

    res.json({
      success: true,
      count: empleados.length,
      data: empleados
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener empleados',
      error: error.message
    });
  }
};

// CREAR
empleadoCtrl.createEmpleado = async (req, res) => {
  try {
    const emailExiste = await Empleado.findOne({ email: req.body.email });
    if (emailExiste) {
      return res.status(400).json({
        success: false,
        message: 'El email ya está registrado'
      });
    }

    const empleado = new Empleado(req.body);
    await empleado.save();

    res.status(201).json({
      success: true,
      message: 'Empleado creado exitosamente',
      data: empleado
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Error de validación',
        errors: messages
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error al crear empleado',
      error: error.message
    });
  }
};

// OBTENER UNO
empleadoCtrl.getEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findById(req.params.id);

    if (!empleado) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado'
      });
    }

    res.json({
      success: true,
      data: empleado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener empleado',
      error: error.message
    });
  }
};

// ACTUALIZAR
empleadoCtrl.updateEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!empleado) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Empleado actualizado',
      data: empleado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar empleado',
      error: error.message
    });
  }
};

// ELIMINAR
empleadoCtrl.deleteEmpleado = async (req, res) => {
  try {
    const empleado = await Empleado.findByIdAndDelete(req.params.id);

    if (!empleado) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Empleado eliminado',
      data: empleado
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar empleado',
      error: error.message
    });
  }
};

module.exports = empleadoCtrl;
