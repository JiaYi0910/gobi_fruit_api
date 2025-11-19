const express = require("express");
const router = express.Router();
const controller = require("../controllers/weeklyFruitsController");

router.get("/", controller.getWeeklyFruits);

module.exports = router;
