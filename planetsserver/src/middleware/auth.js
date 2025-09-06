const { User } = require('../models');

// Dev-only middleware: attaches the demo user to every request that needs auth.
module.exports = async function(req, res, next) {
  const user = await User.findOne({ where: { username: 'demo' } });
  if (!user) return res.status(401).json({ message: 'Demo user not found' });
  req.user = user;
  next();
};
