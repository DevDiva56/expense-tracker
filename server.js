const express =require("express")
const dotenv = require ("dotenv")
const connectDB = require ("./Utils/db")

const authRoutes = require("./Routes/authRoutes")

dotenv.config()
connectDB ()

//Temp Testing
// const User = require("./Models/User")
// console.log("User model loaded", )
// const Budget = require("./Models/Budget")
// console.log("Budget model loaded")
// const Expense = require("./Models/Expense")
// console.log("Expense model loaded")



const app = express()

app.use(express.json())

app.use("/auth", require("./Routes/authRoutes"))

app.use("/budget", require("./Routes/budgetRoutes"))

app.use("/expense", require("./Routes/expenseRoutes"))


app.get("/", (req, res)=>{
    res.send("Expense Tracker API is running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})
