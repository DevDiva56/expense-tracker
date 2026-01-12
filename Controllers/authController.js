const User = require("../Models/User")
const bcrypt = require ("bcryptjs")
const  jwt = require ("jsonwebtoken")
const  generateToken = require ("../Utils/generateToken")

const registerUser = async (req, res) =>{

    try{
        const{name, email, password} =req.body

        if (!name|| !email || !password ){

            return res.status(400).json({message: "All fields are required"})
        
    }

    const userExists = await User.findOne({email})
    if (userExists){
        return res.status (400).json ({message:"User Already Exists"})
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword  = await bcrypt.hash (password, salt)

    const user = await User.create({
        name, 
        email, 
        password : hashedPassword,
    })

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        }
    })
}
catch (error){
    console.error(error)
    res.status(500).json({message:"Server error"})
}
    
}

const loginUser = async (req, res) =>{
    try{
        const {email, password} =req.body

        if(!email || !password){
            return res.status(400).json({message :"All fields are required"})

        }

     const user = await User.findOne({email})
    if (!user){
        return res.status (401).json ({message:"Invalid email or password"})
    }
    const isMatch = await bcrypt.compare (password, user.password)

    if (!isMatch){
        return res.status(401).json({message :"Invalid email or password"})
    }

    const  token  = generateToken(user._id)
    res.status(200).json({
        message:"Login successful",
        token,
        user:{
            id: user._id,
            name : user.name,
            email: user.email,
        }
    })
    }
 catch(error){
    console.error(error)
    res.status(500).json({message: "Server error"})
 }

}

const getMe = async (req, res) =>{
    res.status(200).json({
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,

    });
}

module.exports= {registerUser, loginUser, getMe };

