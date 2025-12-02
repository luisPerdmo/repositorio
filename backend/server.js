const express = require('express');
const app = express();
app.use(express.json());

const pool = require('./db');

app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(5000, () => {
    console.log('Servidor corriendo en puerto 5000');
});
