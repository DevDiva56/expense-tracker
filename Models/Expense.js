const mongoose = require("mongoose")

const expenseSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },

    date: {
      type: Date,
      required: true,
    },

    month: {
      type: String, // auto from date: "2025-01"
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Food", "Travel", "Shopping", "Bills", "Miscellaneous"],
    },

    amount: {
      type: Number,
      required: true,
    },

    note: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model("Expense", expenseSchema)