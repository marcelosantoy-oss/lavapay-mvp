import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Endpoint root
app.get('/', (req, res) => {
  res.send('✅ Backend LavaPay (simulado) activo.');
});

// Simula checkout (no real)
app.post('/checkout', (req, res) => {
  const { userId, amount } = req.body || {};
  // en MVP simulado devolvemos success y una transaction id ficticia
  return res.json({ success: true, txId: 'SIM-' + Date.now(), userId, amount });
});

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
