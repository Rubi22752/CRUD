const express = require('express');
const pool = require('./db');
const app = express();

app.use(express.json()); 

// Configuración para entregar la carpeta de diseño wwwroot
app.use(express.static(__dirname));
app.use('/wwwroot', express.static(__dirname + '/wwwroot'));

// Ruta raíz: muestra tu index.html automáticamente
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// 1. OBTENER PRODUCTOS (GET)
app.get('/productos', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM productos');
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. CREAR PRODUCTO (POST)
app.post('/productos', async (req, res) => {
  try {
    const { nombre, precio } = req.body;
    const nuevoProducto = await pool.query(
      'INSERT INTO productos (nombre, precio) VALUES ($1, $2) RETURNING *',
      [nombre, precio]
    );
    res.status(201).json(nuevoProducto.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. ELIMINAR PRODUCTO (DELETE)
app.delete('/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM productos WHERE id = $1', [id]);
    res.json({ mensaje: "Producto eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 8015;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});