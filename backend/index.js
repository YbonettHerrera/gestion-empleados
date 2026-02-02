const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

// Conexión a la base de datos
require('./database');

// Configuración del puerto
app.set('port', process.env.PORT || 3000)

// Middlewares
app.use(morgan('dev'));                 // Logging de peticiones
app.use(express.json());                // Parsear JSON
app.use(cors({ origin: 'http://localhost:4200' })); // Angular

// Rutas de la API
app.use('/api/empleados', require('./routes/empleado.routes'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Servidor funcionando correctamente',
    version: '1.0.0',
    puerto: app.get('port'),
    endpoints: {
      empleados: '/api/empleados'
    }
  });
});

// Iniciar el servidor
app.listen(app.get('port'), () => {
  console.log('========================================');
  console.log('Servidor activo en el puerto', app.get('port'));
  console.log('URL: http://localhost:' + app.get('port'));
  console.log('API: http://localhost:' + app.get('port') + '/api/empleados');
  console.log('========================================');
});
