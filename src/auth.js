const crypto = require('crypto');
const store = require('./store');

function login(req, res) {
  const { username, password } = req.body || {};
  const user = store.get().users[username];
  if (user && user.locked) return res.status(423).json({ error: 'Account locked after 3 failed attempts' });
  if (!user || user.password !== password) {
    if (user && ++user.failed >= 3) user.locked = true;
    return res.status(401).json({ error: 'Invalid username or password' });
  }
  user.failed = 0;
  const token = crypto.randomBytes(16).toString('hex');
  store.get().sessions[token] = username;
  res.json({ token, name: user.name, username });
}

function logout(req, res) {
  delete store.get().sessions[req.token];
  res.json({ ok: true });
}

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const username = store.get().sessions[token];
  if (!username) return res.status(401).json({ error: 'Not authenticated' });
  req.token = token;
  req.username = username;
  next();
}

module.exports = { login, logout, requireAuth };
