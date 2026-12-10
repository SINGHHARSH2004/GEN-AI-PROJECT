const pdfParse=require("pdf-parse")
const generateInterviewReport=require("../services/ai.services")
const interviewReportModel=require("../models/InterviewReport.model")

async function generateInterViewReportController(req,res) {
    let stage = "validating request"

    try {
        if (!req.file) {
            return res.status(400).json({ message:"Resume PDF is required" })
        }

        const {selfDescription,jobDescription}=req.body
        if (!selfDescription?.trim() || !jobDescription?.trim()) {
            return res.status(400).json({
                message:"Self description and job description are required"
            })
        }

        stage = "extracting resume text"
        const parser = new pdfParse.PDFParse({ data:req.file.buffer })
        let resumeResult
        try {
            resumeResult = await parser.getText()
        } finally {
            await parser.destroy()
        }
        const resumeContent = resumeResult.text
        if (!resumeContent.trim()) {
            return res.status(400).json({ message:"The uploaded PDF contains no extractable text" })
        }

        stage = "generating interview report"
        const interviewReportByAi=await generateInterviewReport(
            resumeContent,
            selfDescription,
            jobDescription
        )
        stage = "saving interview report"
        await interviewReportModel.create({
            user:req.user.id,
            resume:resumeContent,
            selfDescription,
            jobDescription,
            ...interviewReportByAi
        })
        return res.status(201).json({
            message:"Interview report generated successfully",
            report:interviewReportByAi
        })
    } catch (error) {
        console.error(`Failed while ${stage}:`, error)
        return res.status(500).json({
            message:"Failed to generate interview report",
            stage
        })
    }

}
module.exports={generateInterViewReportController}