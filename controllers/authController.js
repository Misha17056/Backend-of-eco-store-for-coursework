const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES_IN = '7d';

const signToken = (user) =>
  jwt.sign({ sub: user._id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

exports.register = async (req, res) => {
  const { username, password, role, customer } = req.body;

  const exists = await User.findOne({ username });
  if (exists) return res.status(409).json({ message: 'Username already taken' });

  const hash = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hash, role, customer });
  await user.save();

  const token = signToken(user);
  res.status(201).json({ token, user: { _id: user._id, username: user.username, role: user.role, customer: user.customer } });
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken(user);
  res.json({ token, user: { _id: user._id, username: user.username, role: user.role, customer: user.customer } });
};

exports.me = async (req, res) => {
  const user = await User.findById(req.userId).select('-password');
  res.json(user);
};