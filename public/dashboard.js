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
