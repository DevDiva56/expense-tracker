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


const getBudgetByMonth = async (req, res) => {
  try {
    const { month } = req.params;
    console.log("Month param:", month);
    console.log("User object:", req.user);

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
    });

    if (!budget) {
      return res.status(404).json({
        message: "Budget not found for this month",
      });
    }

    res.status(200).json(budget);
  } catch (error) {
    console.error("Error in getBudgetByMonth:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const updateBudget = async (req, res) => {
  try {
    const { month } = req.params;
    const { totalAmount, categories } = req.body;

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
    })

    if (!budget) {
      return res.status(404).json({
        message: "Budget not found for this month",
      })
    }

    // Update fields if provided
    if (totalAmount !== undefined) {
      budget.totalAmount = totalAmount;
    }

    if (categories) {
      budget.categories = categories;
    }

    const updatedBudget = await budget.save();

    res.status(200).json({
      message: "Budget updated successfully",
      budget: updatedBudget,
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" })
  }
}

const deleteBudget = async (req, res) => {
  try {
    const { month } = req.params;

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
    })

    if (!budget) {
      return res.status(404).json({
        message: "Budget not found for this month",
      })
    }

    await budget.deleteOne();

    res.status(200).json({
      message: "Budget deleted successfully",
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {createBudget, getAllBudgets,  getBudgetByMonth, updateBudget, deleteBudget,}

