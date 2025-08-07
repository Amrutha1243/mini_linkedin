module.exports = function validateUser(req, res, next) {
  const { name, email, password } = req.body;

  if (req.path.includes('register')) {
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
  }

  if (req.path.includes('login')) {
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }
  }

  next();
};
