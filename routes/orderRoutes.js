const express = require("express");
const { Order, Client, Vendor } = require("../models");
const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      include: [
        { model: Client, attributes: ["id", "name", "email", "phone"] },
        { model: Vendor, attributes: ["id", "name", "email", "phone"] }
      ]
    });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id, {
      include: [
        { model: Client, attributes: ["id", "name", "email", "phone"] },
        { model: Vendor, attributes: ["id", "name", "email", "phone"] }
      ]
    });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    await order.update(req.body);
    res.json(order);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    await order.update(req.body);
    res.json(order);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    await order.destroy();
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
