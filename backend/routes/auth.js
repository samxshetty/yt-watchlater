const express = require('express');
const passport = require('passport');
const router = express.Router();
const { googleCallback, getMe, logout } = require('../controllers/authController');
const protect = require('../middleware/auth');

// Step 1: kick off the OAuth flow
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);

// Step 2: Google redirects back here
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/' }),
  googleCallback
);

router.get('/me', protect, getMe);
router.post('/logout', logout);

module.exports = router;