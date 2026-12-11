const pdfParse=require("pdf-parse")
const generateInterviewReport=require("../services/ai.services")
const interviewReportModel=require("../models/InterviewReport.model")

async function generateInterViewReportController(req,res) {
    let stage = "validating request"

    try {
        const {selfDescription,jobDescription}=req.body
        if (!jobDescription?.trim()) {
            return res.status(400).json({
                message:"Job description is required"
            })
        }
        if (!req.file && !selfDescription?.trim()) {
            return res.status(400).json({
                message:"Upload a resume PDF or provide a self-description"
            })
        }

        let resumeContent = ""
        if (req.file) {
            stage = "extracting resume text"
            const parser = new pdfParse.PDFParse({ data:req.file.buffer })
            let resumeResult
            try {
                resumeResult = await parser.getText()
            } finally {
                await parser.destroy()
            }
            resumeContent = resumeResult.text
            if (!resumeContent.trim()) {
                return res.status(400).json({ message:"The uploaded PDF contains no extractable text" })
            }
        }

        stage = "generating interview report"
        const interviewReportByAi=await generateInterviewReport(
            resumeContent,
            selfDescription || "",
            jobDescription
        )
        stage = "saving interview report"
        const savedReport = await interviewReportModel.create({
            user:req.user.id,
            resume:resumeContent,
            selfDescription:selfDescription || "",
            jobDescription,
            ...interviewReportByAi
        })
        return res.status(201).json({
            message:"Interview report generated successfully",
            interviewReport:{
                ...interviewReportByAi,
                _id:savedReport._id
            }
        })
    } catch (error) {
        console.error(`Failed while ${stage}:`, error)
        const upstreamUnavailable = stage === "generating interview report" &&
            (error.status === 503 || error.statusCode === 503)
        return res.status(upstreamUnavailable ? 503 : 500).json({
            message:upstreamUnavailable
                ? "The AI service is temporarily unavailable. Please try again."
                : "Failed to generate interview report",
            stage
        })
    }

}

async function getInterviewReportByIdController(req,res){
    const {interviewId}=req.params

    const interviewReport=await interviewReportModel.findOne({_id: interviewId,user:req.user.id})

    if(!interviewReport){
        return res.status(404).json({
            message:"INterview report not found."
        })
    }

    res.status(200).json({
        message:"Interview report fetched sucessfully",
        interviewReport
    })
}

/**
 * @description controller to get all inteview reports of logged inuser
 */

async function getAllInterviewReportsController(req,res){
    const interviewReports=await interviewReportModel
        .find({user:req.user.id})
        .select("title matchScore createdAt")
        .sort({createdAt:-1})

    res.status(200).json({
        message:"Interview reports fetched successfully",
        interviewReports
    })
    
}

module.exports={
    generateInterViewReportController,
    getInterviewReportByIdController,
    getAllInterviewReportsController
}