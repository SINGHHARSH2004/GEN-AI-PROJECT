import {getAllInterviewReports,generateInterviewReport,getInterviewReportById}from"../services/interview.api"
import {useCallback,useContext}from"react"
import {InterviewContext} from "../interview.context"
export const useInterview=()=>{

    const context=useContext(InterviewContext)
    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }
    const {loading,setLoading,report,setReport,reports,setReports}=context

    const generateReport=async({jobDescription,selfDescription,resumeFile})=>{
        setLoading(true)
        try{
            const response=await generateInterviewReport({jobDescription,selfDescription,resumeFile})
            if (!response.interviewReport?._id) {
                throw new Error("The generated report was not returned by the server.")
            }
            setReport(response.interviewReport)
            return response.interviewReport
        }finally{
            setLoading(false)
        }
    } 

    const getReportById=useCallback(async(interviewId)=>{
        setLoading(true)
        try{
            const response=await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        }finally{
            setLoading(false)
        }
    },[setLoading,setReport])

    const getReports=useCallback(async()=>{
        setLoading(true)
        try{
            const response=await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        }finally{
            setLoading(false)
        }
    },[setLoading,setReports])

    return {loading,report,reports,generateReport,getReportById,getReports}
}