const {Router}=require('express')

const authRouter=Router()

const authController=require('../controllers/auth.controller')
/**
 * @route POST/api/auth/register
 * @description register a new user
 * @access public
 */

authRouter.post("/register",authController.registerUserController)

/**api logic goes in authController */
module.exports=authRouter