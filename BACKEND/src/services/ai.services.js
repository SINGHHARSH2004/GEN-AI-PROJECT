const {GoogleGenAI}=require("@google/genai");
const {z}=require("zod");
const {zodToJsonSchema}=require("zod-to-json-schema");

const ai=new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema=z.object({
    matchScore:z.numner().description("a score b/w 0 to 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions:z.array(z.object({
        question:z.string().description("The technical question can beasked during the interview"),
        intention:z.string().description("The intention behind the question"),
        answer:z.string().description("The answer to the technical question")
    })).description("Technical questions that can be asked during the interview"),

    behavioralQuestions:z.array(z.object({
         question:z.string().description("The technical question can beasked during the interview"),
        intention:z.string().description("The intention behind the question"),
        answer:z.string().description("The answer to the technical question")
    })).description("Behavioral questions that can be asked during the interview"),

    skillGaps:z.array(z.object({
        skill:z.string().description("The skill that the candidate needs to improve"),
        severity:z.enum(["low","medium","high"]).description("The severity of the skill gap"),
    })).description("Skill gaps that the candidate needs to improve"),

    perprationPlan:z.array(z.object({
        day:z.number().description("the day number in the prepration plan,starting from 1"),
        focus:z.string().description("the main focus of this day in the prepration plan,eg.data structure , system design, mock interview"),
        tasks:z.array(z.string()).description("list of tasks  to be done this day to follow the prepration")
    })).description("A preparation plan for the candidate to improve their skills and prepare for the interview effectively")

})

async function generateInterviewReport(resume,selfDescription,jobDescription){
    const prompt=`Generate an interview report for a candidate with the following details:
            Resume:${resume}
            self Description:${selfDescription}
            job Description:${jobDescription}`

    const response=await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:"prompt",
        config:{
            responseMimeType:"application/json",
            responseJsonSchema:zodToJsonSchema(interviewReportSchema)
        }
        console.log(JSON.parse(response.text))
    })
}

module.exports=invokeGeminiAi

 