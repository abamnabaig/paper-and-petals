
const express = require("express");
const router = express.Router();

const {
    createOrder,
    getOrders
} = require("../controllers/orderController");

// GET all saved orders
router.get("/", getOrders);

// POST a new order
router.post("/", createOrder);

module.exports = router;
