const express = require("express");
const router = express.Router();

const {
  createBudget,
  getAllBudgets,
  getBudgetByMonth,
  updateBudget,
  deleteBudget,
} = require("../Controllers/budgetController");

const { protect } = require("../Middlewares/authMiddleware");

router.post("/create", protect, createBudget);
router.get("/all", protect, getAllBudgets);
router.get("/:month", protect, getBudgetByMonth);
router.put("/update/:month", protect, updateBudget);
router.delete("/delete/:month", protect, deleteBudget);

module.exports = router;
