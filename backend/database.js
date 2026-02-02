const mongoose= require('mongoose');
// URI de conexión a MongoDB
const URI = 'mongodb://localhost/empleados';

// Conexión a la base de datos
mongoose.connect(URI)
.then(() => {
console.log(' Base de datos conectada');
console.log(' Base de datos: empleados');
console.log(' Host: localhost:27017');
})
.catch(err=> {
console.error('Error de conexión a MongoDB:', err.message);
console.log('');
console.log(' Soluciones posibles:');
console.log('   1. Verifica que MongoDB esté corriendo: mongod');
console.log('   2. O inicia el servicio: net startMongoDB');
process.exit(1);
});
module.exports= mongoose;