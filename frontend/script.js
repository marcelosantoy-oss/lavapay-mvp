
let saldo = 0;
const historial = [];

// ====== Mostrar estado del servidor ======
fetch('http://localhost:3000/api/status')
  .then(res => res.json())
  .then(data => {
    const statusDiv = document.createElement('div');
    statusDiv.textContent = data.status;
    statusDiv.style.fontWeight = 'bold';
    statusDiv.style.marginBottom = '10px';
    document.querySelector('header').appendChild(statusDiv);
  })
  .catch(err => console.error('Error al conectar con el backend:', err));

// ====== Función de recarga simulada ======
document.getElementById('recargar-btn').onclick = () => {
  const monto = parseFloat(prompt('Ingresa monto a recargar:', '100'));
  if (!isNaN(monto) && monto > 0) {
    saldo += monto;
    document.getElementById('saldo').textContent = `$${saldo.toFixed(2)} MXN`;
    alert(`Saldo recargado: $${monto.toFixed(2)} MXN`);
  } else {
    alert('Monto inválido');
  }
};

// ====== Función de checkout simulado ======
document.getElementById('checkout-btn').onclick = () => {
  fetch('http://localhost:3000/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: 'usuario123', amount: 50 })
  })
    .then(res => res.json())
    .then(data => {
      historial.push({
        txId: data.txId,
        userId: data.userId,
        amount: data.amount,
        fecha: new Date().toLocaleString()
      });
      actualizarHistorial();
      alert(`Checkout simulado: TXID=${data.txId}`);
    })
    .catch(err => console.error('Error en checkout:', err));
};

// ====== Actualizar tabla de historial ======
function actualizarHistorial() {
  const tbody = document.getElementById('historial-table').querySelector('tbody');
  tbody.innerHTML = '';
  historial.forEach(tx => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${tx.txId}</td>
      <td>${tx.userId}</td>
      <td>$${tx.amount.toFixed(2)}</td>
      <td>${tx.fecha}</td>
    `;
    tbody.appendChild(tr);
  });
}