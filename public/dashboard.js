const token = sessionStorage.getItem('token');
if (!token) location.href = 'index.html';
const auth = { Authorization: 'Bearer ' + token };
async function loadBalance() {
  const res = await fetch('/api/balance', { headers: auth });
  if (!res.ok) { location.href = 'index.html'; return; }
  const d = await res.json();
  document.getElementById('welcome').textContent = d.name;
  document.getElementById('balance').textContent = '$' + d.balance.toFixed(2);
}
document.getElementById('logout').addEventListener('click', async () => {
  await fetch('/api/logout', { method: 'POST', headers: auth });
  sessionStorage.clear(); location.href = 'index.html';
});
loadBalance();

document.getElementById('transfer-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = document.getElementById('transfer-msg');
  const res = await fetch('/api/transfer', { method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({ to: document.getElementById('recipient').value, amount: document.getElementById('amount').value, memo: document.getElementById('memo').value }) });
  const d = await res.json();
  msg.className = res.ok ? 'success' : 'error';
  msg.textContent = res.ok ? 'Transfer successful' : d.error;
  if (res.ok) loadBalance();
});

async function loadHistory() {
  const res = await fetch('/api/transactions', { headers: auth });
  const d = await res.json();
  document.getElementById('history-body').innerHTML = d.transactions.map(t =>
    `<tr data-testid="history-row"><td>${t.id}</td><td>${t.from}</td><td>${t.to}</td><td>$${t.amount.toFixed(2)}</td><td>${(t.memo || '').replace(/</g, '&lt;')}</td></tr>`).join('');
}
loadHistory();
document.getElementById('transfer-form').addEventListener('submit', () => setTimeout(loadHistory, 300));
