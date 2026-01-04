const express = require('express');
const router = express.Router();
let bcrypt;
try { bcrypt = require('bcrypt'); } catch (e) { bcrypt = null; console.warn('bcrypt not installed; authentication endpoints require it'); }
let jwt;
try { jwt = require('jsonwebtoken'); } catch (e) { jwt = null; console.warn('jsonwebtoken not installed; authentication endpoints require it'); }
const crypto = require('crypto');
function getUserModel() {
  try { return require('../models/User'); } catch (e) { return null; }
}
let sgMail;
try { sgMail = require('@sendgrid/mail'); } catch (e) { sgMail = null; console.warn('@sendgrid/mail not installed; email sending disabled'); }

const JWT_SECRET = process.env.JWT_SECRET || 'please_set_a_strong_secret';
const COOKIE_NAME = 'qlab_token';

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

function createToken(user) {
  if (!jwt) throw new Error('jsonwebtoken not installed');
  return jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const User = getUserModel();
    if (!User) return res.status(500).json({ error: 'Server misconfigured (mongoose missing). Install dependencies and set MONGODB_URI or remove DB requirement.' });

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email already in use' });

    if (!bcrypt) return res.status(500).json({ error: 'Server misconfigured (bcrypt missing). Run `npm install` in backend.' });
    const passwordHash = await bcrypt.hash(password, 10);
    const verifyToken = crypto.randomBytes(24).toString('hex');
    const verifyExpires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 hours

    const user = new User({ email: email.toLowerCase(), passwordHash, name, verifyToken, verifyExpires });
    await user.save();

    // Send verification email (if configured)
    const verifyUrl = `${req.protocol}://${req.get('host')}/api/auth/verify?token=${verifyToken}&email=${encodeURIComponent(user.email)}`;
    if (process.env.SENDGRID_API_KEY && process.env.EMAIL_FROM) {
      const msg = {
        to: user.email,
        from: process.env.EMAIL_FROM,
        subject: 'Verify your Q.Lab account',
        text: `Click to verify: ${verifyUrl}`,
        html: `<p>Click to verify your account: <a href="${verifyUrl}">${verifyUrl}</a></p>`
      };
      try { await sgMail.send(msg); } catch (e) { console.error('SendGrid send failed', e); }
    }

    // For development, return a note with verification link if email not configured
    res.status(201).json({ success: true, verifyUrl: process.env.SENDGRID_API_KEY ? undefined : verifyUrl });
  } catch (err) {
    console.error('Register error', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify
router.get('/verify', async (req, res) => {
  const { token, email } = req.query || {};
  if (!token || !email) return res.status(400).json({ error: 'Missing token or email' });

  const User = getUserModel();
  if (!User) return res.status(500).json({ error: 'Server misconfigured (mongoose missing).' });

  const user = await User.findOne({ email, verifyToken: token });
  if (!user) return res.status(400).json({ error: 'Invalid token' });
  if (user.verifyExpires && user.verifyExpires < new Date()) return res.status(400).json({ error: 'Token expired' });

  user.verified = true;
  user.verifyToken = undefined;
  user.verifyExpires = undefined;
  await user.save();

  res.json({ success: true });
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const User = getUserModel();
    if (!User) return res.status(500).json({ error: 'Server misconfigured (mongoose missing).' });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    if (!bcrypt) return res.status(500).json({ error: 'Server misconfigured (bcrypt missing). Run `npm install` in backend.' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = createToken(user);

    // Set httpOnly cookie (works for dev without https if secure flag not set)
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({ success: true, user: { id: user._id, email: user.email, verified: user.verified, name: user.name } });
  } catch (err) {
    console.error('Login error', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: 'lax' });
  res.json({ success: true });
});

// Middleware to protect routes
function requireAuth(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME] || req.get('Authorization')?.replace(/^Bearer\s+/, '');
  if (!token) return res.status(401).json({ error: 'Not authenticated' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    console.error('Auth token invalid', err);
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Whoami
router.get('/me', async (req, res) => {
  try {
    const token = req.cookies?.[COOKIE_NAME] || req.get('Authorization')?.replace(/^Bearer\s+/, '');
    if (!token) return res.status(200).json({ user: null });
    const payload = jwt.verify(token, JWT_SECRET);
    return res.json({ user: { id: payload.id, email: payload.email } });
  } catch (err) {
    return res.status(200).json({ user: null });
  }
});

module.exports = router;
module.exports.requireAuth = requireAuth;