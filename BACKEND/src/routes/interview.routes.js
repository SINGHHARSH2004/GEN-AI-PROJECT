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


/**
 * @route GET/api/interview/report/:interviewId
 * @description get interview report by interviewId
 * @access private
 */

interviewRouter.get("/report/:interviewId",authMIddleware.authUser,interviewController.getInterviewReportByIdController)


/**
 * @route GET/api/interview/
 * @description get allinterview report of loggd in user
 * @access private
 */

interviewRouter.get("/",authMIddleware.authUser,interviewController.getAllInterviewReportsController)

module.exports=interviewRouter