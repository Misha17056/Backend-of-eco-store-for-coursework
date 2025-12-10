const Product = require("../models/Product");

module.exports = {
  getAll: async (req, res) => {
    res.json(await Product.find());
  },
  getOne: async (req, res) => {
    res.json(await Product.findById(req.params.id));
  },
  create: async (req, res) => {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  },
  update: async (req, res) => {
    res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }));
  },
  delete: async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  }
};