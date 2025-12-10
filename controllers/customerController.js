const Customer = require("../models/Customer");

module.exports = {
  getAll: async (req, res) => {
    res.json(await Customer.find());
  },
  getOne: async (req, res) => {
    res.json(await Customer.findById(req.params.id).populate("order_history"));
  },
  create: async (req, res) => {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(201).json(customer);
  },
  update: async (req, res) => {
    res.json(await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true }));
  },
  delete: async (req, res) => {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted" });
  }
};