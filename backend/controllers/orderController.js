const Order = require("../models/Order");

const listOrders = async (req, res) => {
  const orders = await Order.find().populate("user").populate("items.product").sort({ createdAt: -1 });
  res.json(orders);
};

const createOrder = async (req, res) => {
  const { userId, items } = req.body;
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const order = await Order.create({ user: userId, items, total });
  res.json(order);
};

const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const o = await Order.findByIdAndUpdate(id, { status }, { new: true });
  res.json(o);
};

module.exports = { listOrders, createOrder, updateStatus };
