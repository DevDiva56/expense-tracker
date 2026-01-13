const mongoose = require ("mongoose")

const budgetSchema = mongoose.Schema(

    {
        user:{
            type: mongoose.Schema.Types.ObjectId,
             required: true,
             ref: "User",
        },

        month:{
            type: String,
            required: true,
        },

        totalAmount:{
            type: Number,
            required: true,
        },

        categories:{
            food:{type: Number, default: 0},
            travel:{type: Number, default: 0},
            shopping :{type: Number, default: 0},
            bills:{type:Number, default:0},
             miscellaneous: { type: Number, default: 0 },
        },

        totalSpent: {
            type: Number,
            default: 0,
        },
    },
      {
        timestamp: true,
      }

)

module.exports = mongoose.model("Budget", budgetSchema)