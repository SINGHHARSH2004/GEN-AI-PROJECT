const {Router}=require('express')
const authRouter=Router()


// another way to write the above code is  
// const express=require('express')
// const authRouter=express.Router()

const authController=require('../controllers/auth.controller')

const authMiddleware=require('../middlewares/auth.middleware')
/**
 * @route POST/api/auth/register
 * @description register a new user
 * @access public
 */

authRouter.post("/register",authController.registerUserController)

/**
 * @route Post/api/auth/login
 * @description login user with email and password
 * @access public
 */

authRouter.post("/login",authController.loginUserController)

/**
 * @route get/api/auth/logout
 * @description clear token from user cookie and  add the token in blacklist
 * @access public
 */

authRouter.get("/logout",authController.logoutUserController)

/**
 * @route get/api/auth/get-me
 * @description get the logged in user details
 * @access private
 */
authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)

/**api logic goes in authController */
module.exports=authRouter