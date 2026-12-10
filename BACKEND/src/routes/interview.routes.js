const express=require("express")
const authMIddleware=require("../middlewares/auth.middleware")
const interviewRouter=express.Router()
const interviewController=require("../controllers/interview.controller")
const upload=require("../middlewares/file.middleware")
/**
 * @route POST/api/interview/
 * @description generate new interview report on tje basic of user self description , ruseme pdf,and job description
 * @access private
 */
interviewRouter.post("/",authMIddleware.authUser,upload.single("resume"),interviewController.generateInterViewReportController)



module.exports=interviewRouter