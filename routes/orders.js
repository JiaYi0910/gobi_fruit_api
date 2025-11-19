const express = require("express");
const router = express.Router();
const controller = require("../controllers/ordersController");

router.get("/", controller.getAllOrders);
router.get("/:id", controller.getOrderDetail);

module.exports = router;
