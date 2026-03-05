const express = require('express'); // El motor del servidor
require('dotenv').config();         // Lee tus secretos del .env
const cors = require('cors');       // Da permisos de conexión
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

 // Permite que el servidor entienda datos JSON

// Conecta las rutas con la URL base /api/auth
app.use('/api/auth', require('./routes/auth.routes'));

// Enciende el servidor en el puerto 3000
app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
});
