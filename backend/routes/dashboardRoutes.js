const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const dashboardController = require("../controllers/dashbaordController");

router.get("/", auth, dashboardController.getDashboardStats);

module.exports = router;