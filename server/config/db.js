const mongoose = require('mongoose');
let cached;
module.exports = async () => {
  if (mongoose.connection.readyState === 1) return;
  if (!cached) cached = mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB connected'));
  try { await cached; } catch (e) { cached = null; throw e; }
};