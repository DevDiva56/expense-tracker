const Budget = require("../Models/Budget")

const createBudget =async(req, res)=>{
    try{
        const{month, totalAmount, categories} =req.body

        if(!month || !totalAmount){
            return res.status(400).json({
                message:"Month and total amount are required",
            })

        }

        const existingBudget = await Budget.findOne({
            user: req.user._id,
            month,

        })

        if(existingBudget){
            return res.status(400).json({
                message :  "Budget for this month already exists",
            })
        }
        const budget  =await Budget.create({
            user: req.user._id,
            month,
            totalAmount,
            categories,
        })

        res.status(201).json({
              message: "Budget created successfully",
              budget,
        })
    }
    catch (error){
        console.error(error)
        res.status(500).json({
            message: "Server Error"
        })
    }

}

const getAllBudgets = async (req, res) =>{

    try{
        const budgets = await Budget.find({user: req.user._id}).sort({month: -1,})

        res.status(200).json(budgets)
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            message: "Server Error"
        })
    }

}



module.exports = {createBudget, getAllBudgets}

