const { Pool } = require('pg');

// Configuración de la base de datos
const pool = new Pool({
    user: 'postgres',          // Cambia esto por tu usuario de PostgreSQL
    host: 'localhost',          // Dirección del servidor de PostgreSQL
    database: 'Portafolio',  // Nombre de tu base de datos
    password: 'P31181030',        // Contraseña de tu usuario
    port: 5432,                 // Puerto por defecto de PostgreSQL
});

pool.connect()
  .then(() => console.log("📌 Conectado a PostgreSQL correctamente"))
  .catch(err => console.error("❌ Error conectando a PostgreSQL:", err));

module.exports = pool;