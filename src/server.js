const express = require('express');
const path = require('path');
const store = require('./store');
const auth = require('./auth');
const { transfer } = require('./transfer');
const { history } = require('./history');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.post('/api/login', auth.login);
app.post('/api/logout', auth.requireAuth, auth.logout);
app.get('/api/balance', auth.requireAuth, (req, res) => {
  const u = store.get().users[req.username];
  res.json({ username: req.username, name: u.name, balance: u.balance });
});

app.post('/api/transfer', auth.requireAuth, transfer);

app.get('/api/transactions', auth.requireAuth, history);

// Test support endpoint (not for production)
app.post('/api/test/reset', (req, res) => { store.reset(); res.json({ ok: true }); });

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Digital Wallet running on http://localhost:${port}`));
}
module.exports = app;
