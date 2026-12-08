const store = require('./store');
function history(req, res) {
  const list = store.get().transactions.filter(t => t.from === req.username || t.to === req.username);
  res.json({ transactions: list });
}
module.exports = { history };
