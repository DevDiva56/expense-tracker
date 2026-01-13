const express = require ("express")
const router = express.Router()

const{createBudget, getAllBudgets} = require("../Controllers/budgetController")
const{protect} = require("../Middlewares/authMiddleware")



router.post("/create", protect, createBudget )

router.get("/all", protect, getAllBudgets)


module.exports =router

