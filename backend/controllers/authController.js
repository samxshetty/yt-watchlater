const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.googleCallback = (req, res) => {
  const token = generateToken(req.user._id);

  // Set as httpOnly cookie so the frontend JS can't read it directly (more secure)
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  // Redirect back to the frontend after login
  res.redirect(process.env.CLIENT_URL);
};

exports.getMe = (req, res) => {
  res.json({ user: req.user });
};

exports.logout = (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
};