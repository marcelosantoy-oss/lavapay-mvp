// Demo frontend script: maneja saldo en localStorage y simula recargas
const balanceEl = document.getElementById('balance');
const historyEl = document.getElementById('history');
const btnRecargar = document.getElementById('btnRecargar');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');

function getState() {
  return JSON.parse(localStorage.getItem('lavapay_state') || '{"balance":0,"tx":[]}');
}
function saveState(s) {
  localStorage.setItem('lavapay_state', JSON.stringify(s));
}
function render() {
  const s = getState();
  balanceEl.textContent = '$' + s.balance.toFixed(2) + ' MXN';
  historyEl.innerHTML = s.tx.slice().reverse().map(t=>`<div class="tx"><strong>${t.title}</strong><div class="muted">${t.date}</div><div>$ ${t.amount.toFixed(2)}</div></div>`).join('') || '<div class="muted">Sin transacciones</div>';
}

btnRecargar.addEventListener('click', ()=> {
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', ()=> {
  modal.style.display = 'none';
});

document.querySelectorAll('.amt').forEach(b => {
  b.addEventListener('click', ()=> {
    const amt = parseFloat(b.dataset.amt);
    // simulación de pago
    const s = getState();
    s.balance += amt;
    s.tx.push({title:'Recarga simulada', date:new Date().toLocaleString(), amount: amt});
    saveState(s);
    render();
    modal.style.display = 'none';
    alert('Recarga simulada de $' + amt + ' MXN realizada.');
  });
});

// init
if(!localStorage.getItem('lavapay_state')) {
  saveState({balance:0,tx:[]});
}
render();
