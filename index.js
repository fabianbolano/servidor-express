require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas básicas
app.get('/', (_req, res) => res.json({ ok: true, message: 'Hola desde Express 🚀' }));
app.get('/salud', (_req, res) => res.send('Todo ok ✅'));

// Parámetro de ruta: /saluda/Fabian
app.get('/saluda/:nombre', (req, res) => {
  const { nombre } = req.params;
  res.json({ ok: true, saludo: `Hola, ${nombre}!` });
});

// Query params: /suma?a=10&b=5
app.get('/suma', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({ ok: false, error: 'Parámetros a y b deben ser números' });
  }
  res.json({ ok: true, resultado: a + b });
});

// POST con JSON: { "mensaje": "hola" }
app.post('/eco', (req, res) => res.json({ ok: true, recibido: req.body }));

// 404 por defecto
app.use((_req, res) => res.status(404).json({ ok: false, error: 'Ruta no encontrada' }));

// Manejador de errores
app.use((err, _req, res, _next) => {
  console.error('Error no controlado:', err);
  res.status(500).json({ ok: false, error: 'Error interno del servidor' });
});

app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
