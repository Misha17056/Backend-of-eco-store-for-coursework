const bcrypt = require('bcrypt');
const User = require('../models/User');

module.exports = {
  getAll: async (req, res) => {
    const users = await User.find().select('-password');
    res.json(users);
  },

  getOne: async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');
    res.json(user);
  },

  create: async (req, res) => {
    const { username, password, role, customer } = req.body;

    const exists = await User.findOne({ username });
    if (exists) return res.status(409).json({ message: 'Username already taken' });

    const hash = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hash, role, customer });
    await user.save();

    res.status(201).json({ _id: user._id, username: user.username, role: user.role, customer: user.customer });
  },

  update: async (req, res) => {
    const { username, password, role, customer } = req.body;

    if (username) {
      const exists = await User.findOne({ username, _id: { $ne: req.params.id } });
      if (exists) return res.status(409).json({ message: 'Username already taken' });
    }

    const update = { username, role, customer };
    if (password) {
      update.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }).select('-password');
    res.json(user);
  },

  delete: async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  }
};