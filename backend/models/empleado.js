const mongoose = require('mongoose');
const { Schema } = mongoose;

// Definición del esquema de empleado
const EmpleadoSchema = new Schema({
  nombres: { 
    type: String, 
    required: [true, 'El nombre es obligatorio'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
    maxlength: [50, 'El nombre no puede exceder 50 caracteres']
  },
  apellidos: { 
    type: String, 
    required: [true, 'Los apellidos son obligatorios'],
    trim: true,
    minlength: [2, 'Los apellidos deben tener al menos 2 caracteres'],
    maxlength: [50, 'Los apellidos no pueden exceder 50 caracteres']
  },
  email: { 
    type: String, 
    required: [true, 'El email es obligatorio'],
    unique: true, 
    lowercase: true, 
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  cargo: { 
    type: String, 
    required: [true, 'El cargo es obligatorio'],
    trim: true,
    minlength: [3, 'El cargo debe tener al menos 3 caracteres'],
    maxlength: [100, 'El cargo no puede exceder 100 caracteres']
  },
  salario: { 
    type: Number, 
    required: [true, 'El salario es obligatorio'],
    min: [0, 'El salario no puede ser negativo'],
    max: [1000000000, 'El salario excede el límite permitido']
  },
  fecha_contratacion: { 
    type: Date, 
    default: Date.now
  },
  estado_activo: { 
    type: Boolean, 
    default: true 
  }
}, {
  timestamps: true
});

// Índice para búsquedas rápidas
EmpleadoSchema.index({ email: 1 });

module.exports = mongoose.model('Empleado', EmpleadoSchema);
