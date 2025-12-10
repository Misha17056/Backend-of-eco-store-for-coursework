const Category = require("../models/Category");

module.exports = {
  getAll: async (req, res) => {
    res.json(await Category.find());
  },
  getOne: async (req, res) => {
    res.json(await Category.findById(req.params.id));
  },
  create: async (req, res) => {
    const cat = new Category(req.body);
    await cat.save();
    res.status(201).json(cat);
  },
  update: async (req, res) => {
    res.json(await Category.findByIdAndUpdate(req.params.id, req.body, { new: true }));
  },
  delete: async (req, res) => {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  }
};