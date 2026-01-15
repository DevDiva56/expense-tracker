const express = require("express")
const router = express.Router()

const { addExpense, getAllExpenses, getExpensesByMonth,  updateExpense, deleteExpense} = require("../Controllers/expenseController")
const { protect } = require("../Middlewares/authMiddleware")

router.post("/add", protect, addExpense)

router.get("/all", protect, getAllExpenses)

router.get("/:month", protect, getExpensesByMonth)

router.put("/update/:id", protect, updateExpense)

router.delete("/delete/:id", protect, deleteExpense)

module.exports = router