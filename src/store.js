// In-memory data store (reset on restart). Test hook: POST /api/test/reset
const seed = () => ({
  users: {
    alice: { password: 'Password1!', name: 'Alice Adams', balance: 1000, failed: 0, locked: false },
    bob:   { password: 'Password2!', name: 'Bob Brown',   balance: 500,  failed: 0, locked: false },
    carol: { password: 'Password3!', name: 'Carol Clark', balance: 250,  failed: 0, locked: false }
  },
  transactions: [],
  sessions: {}
});
let state = seed();
module.exports = {
  get: () => state,
  reset: () => { state = seed(); }
};
