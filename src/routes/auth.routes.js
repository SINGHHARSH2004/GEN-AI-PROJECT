const {Router}=require('express')

const authRouter=Router()

const authController=require('../controllers/auth.controller')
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

/**api logic goes in authController */
module.exports=authRouter