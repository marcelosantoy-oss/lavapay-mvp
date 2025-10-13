import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';   // <-- agregar esto

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());          // <-- permitir CORS
app.use(express.json());

// Endpoint root
app.get('/', (req, res) => {
  res.send('✅ Backend LavaPay (simulado) activo.');
});

// Endpoint status
app.get('/api/status', (req, res) => {
  res.json({ status: 'Servidor funcionando correctamente' });
});

// Simula checkout
app.post('/checkout', (req, res) => {
  const { userId, amount } = req.body || {};
  return res.json({ success: true, txId: 'SIM-' + Date.now(), userId, amount });
});

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
