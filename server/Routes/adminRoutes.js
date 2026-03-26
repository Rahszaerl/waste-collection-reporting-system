const express = require("express");
const router = express.Router();
const Report = require("../models/Report");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/stats", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const totalReports = await Report.countDocuments();

    const pendingReports = await Report.countDocuments({
      status: "Pending",
    });

    const resolvedReports = await Report.countDocuments({
      status: "Resolved",
    });

    const totalUsers = await User.countDocuments();

    res.json({
      totalReports,
      pendingReports,
      resolvedReports,
      totalUsers,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;