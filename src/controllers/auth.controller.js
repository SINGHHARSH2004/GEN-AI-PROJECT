const userModel=require('../models/user.model')
const bcrypt=require('bcryptjs')
const jwt=require("jsonwebtoken")
const tokenBlacklistModel=require('../models/blacklist.model')

/**
 *@name registerUserController
 *@description register a new user , expects username, email and password in require
 *@access Public 
 *
 */
async function registerUserController(req,res){
    const {username,email,password}=req.body

    if(!username || !email || !password){
        return res.status(400).json({
            message:"please provide all the required fields"
        })
    }
    const isUserAlreadyExist=await userModel.findOne({
        $or:[{username},{email}]
    })

    if(isUserAlreadyExist){
        return res.status(400).json({
            message:"user already exist"
        })
    }

    const hash= await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,
        email,
        password:hash
    })

    const token=jwt.sign(
        {
            id: user._id,username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )

    res.cookie("token",token)

    res.status(201).json({
        message:"User registered sucessfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
/**
 * @name loginUserController
 * @description login a user , excepts email and password int the request body
 * @access public
 */

async function loginUserController(req,res){
    const {email,password}=req.body

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"Invalid mail or password"
        })
    }
    const isPasswordValid=await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

     const token=jwt.sign(
        {
            id: user._id,username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.cookie("token",token)
    res.status(200).json({
        message:"user loggedIn sucessfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

/**
 * 
 * @name logoutUserController
 * @description clear token from user cookie and  add the token in blacklist
 * @access public 
 */
async function logoutUserController(req,res){
   const token=req.cookies.token
   if(token){
    await tokenBlacklistModel.create({token})
   }
   res.clearCookie("token")
   res.status(200).json({
    message:"user logged out sucessfully"
   })
}


/**
 * @name getMeController
 * @description get the logged in user details
 * @access private
 */
async function getMeController(req,res){
    const user=await userModel.findById(req.user.id)


    res.status(200).json({
        message:"User details fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
module.exports={
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}