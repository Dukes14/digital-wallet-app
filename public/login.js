document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const err = document.getElementById('login-error');
  err.textContent = '';
  const res = await fetch('/api/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: document.getElementById('username').value, password: document.getElementById('password').value })
  });
  const data = await res.json();
  if (!res.ok) { err.textContent = data.error; return; }
  sessionStorage.setItem('token', data.token);
  sessionStorage.setItem('name', data.name);
  location.href = 'dashboard.html';
});
