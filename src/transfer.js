const store = require('./store');
const DAILY_LIMIT = 5000;

function transfer(req, res) {
  const { to, amount, memo } = req.body || {};
  const s = store.get();
  const from = s.users[req.username];
  const dest = s.users[to];
  if (to === req.username) return res.status(400).json({ error: 'Cannot transfer to yourself' });
  if (!dest) return res.status(404).json({ error: 'Recipient not found' });
  const amt = Number(amount);
  if (Number.isNaN(amt)) return res.status(400).json({ error: 'Amount must be a number' });
  if (amt <= 0) return res.status(400).json({ error: 'Amount must be greater than zero' });
  const today = new Date().toISOString().slice(0, 10);
  const sentToday = s.transactions.filter(x => x.from === req.username && x.date.startsWith(today)).reduce((a, x) => a + x.amount, 0);
  if (sentToday + amt > DAILY_LIMIT) return res.status(400).json({ error: 'Daily transfer limit exceeded' });
  if (amt > from.balance) return res.status(400).json({ error: 'Insufficient funds' });
  from.balance -= amt;
  dest.balance += amt;
  if (memo && String(memo).length > 100) return res.status(400).json({ error: 'Memo must be 100 characters or fewer' });
  const tx = { id: s.transactions.length + 1, from: req.username, to, amount: amt, memo: memo ? String(memo) : '', date: new Date().toISOString() };
  s.transactions.push(tx);
  res.json({ ok: true, balance: from.balance, transaction: tx });
}
module.exports = { transfer, DAILY_LIMIT };
