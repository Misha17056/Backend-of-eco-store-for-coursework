const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');

exports.createOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { customer: customerId, items, status } = req.body;

    const customer = await Customer.findById(customerId).session(session);
    if (!customer) {
      await session.abortTransaction(); session.endSession();
      return res.status(404).json({ message: "Customer not found" });
    }

    let total = 0;
    const preparedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product).session(session);
      if (!product) {
        await session.abortTransaction(); session.endSession();
        return res.status(404).json({ message: `Product ${item.product} not found` });
      }
      if (product.stock < item.quantity) {
        await session.abortTransaction(); session.endSession();
        return res.status(400).json({ message: `Not enough stock for product ${product.name}` });
      }

      const price_at_purchase = product.price;
      total += item.quantity * price_at_purchase;

      product.stock -= item.quantity;
      await product.save({ session });

      preparedItems.push({
        product: product._id,
        quantity: item.quantity,
        price_at_purchase
      });
    }

    const newOrder = await Order.create([{
      customer: customer._id,
      items: preparedItems,
      total,
      status
    }], { session }).then(d => d[0]);

    customer.order_history.push(newOrder._id);
    await customer.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({ message: "Order created successfully", order: newOrder });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};