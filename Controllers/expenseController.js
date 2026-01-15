const Expense = require("../Models/Expense")

const getMonthFromDate = (date) => {
  const d = new Date(date);
  const month = d.getMonth() + 1;
  return `${d.getFullYear()}-${month.toString().padStart(2, "0")}`;
}


const addExpense = async (req, res) => {
  try {
    const { date, category, amount, note } = req.body;

    if (!date || !category || !amount) {
      return res.status(400).json({
        message: "Date, category and amount are required",
      })
    }

    const month = getMonthFromDate(date);

    const expense = await Expense.create({
      user: req.user._id,
      date,
      month,
      category,
      amount,
      note,
    })

    res.status(201).json({
      message: "Expense added successfully",
      expense,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

const getAllExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 })
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch expenses" })
    }
}

const getExpensesByMonth = async (req, res) => {
    try {
        const { month } = req.params;

        const expenses = await Expense.find({
            user: req.user.id,
            month: month
        }).sort({ date: -1 })

        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch expenses by month" });
    }
}

const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const { date, category, amount, note } = req.body;

        const expense = await Expense.findOne({
            _id: id,
            user: req.user.id
        });

        if (!expense) {
            return res.status(404).json({ message: "Expense not found" });
        }

        if (date) {
            expense.date = date;
            expense.month = `${new Date(date).getFullYear()}-${(new Date(date).getMonth() + 1).toString().padStart(2,'0')}`;
        }
        if (category) expense.category = category;
        if (amount !== undefined) expense.amount = amount;
        if (note) expense.note = note;

        const updatedExpense = await expense.save();

        res.status(200).json({
            message: "Expense updated successfully",
            expense: updatedExpense
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const expense = await Expense.findOne({
      _id: id,
      user: req.user.id
    })

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    await expense.deleteOne();

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { addExpense, getAllExpenses,   getExpensesByMonth,  updateExpense, deleteExpense}