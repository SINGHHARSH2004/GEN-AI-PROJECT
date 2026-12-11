const {GoogleGenAI}=require("@google/genai");
const {z}=require("zod");

const ai=new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema=z.object({
    matchScore:z.number().describe("a score b/w 0 to 100 indicating how well the candidate's profile matches the job describe"),
    technicalQuestions:z.array(z.object({
        question:z.string().describe("The technical question can beasked during the interview"),
        intention:z.string().describe("The intention behind the question"),
        answer:z.string().describe("The answer to the technical question can be")
    })).describe("Technical questions that can be asked during the interview"),

    behavioralQuestions:z.array(z.object({
         question:z.string().describe("The technical question can beasked during the interview"),
        intention:z.string().describe("The intention behind the question"),
        answer:z.string().describe("The answer to the technical question")
    })).describe("Behavioral questions that can be asked during the interview"),

    skillGaps:z.array(z.object({
        skill:z.string().describe("The skill that the candidate needs to improve"),
        severity:z.enum(["low","medium","high"]).describe("The severity of the skill gap"),
    })).describe("Skill gaps that the candidate needs to improve"),

    preparationPlan:z.array(z.object({
        day:z.number().describe("the day number in the prepration plan,starting from 1"),
        focus:z.string().describe("the main focus of this day in the prepration plan,eg.data structure , system design, mock interview"),
        tasks:z.array(z.string()).describe("list of tasks  to be done this day to follow the prepration")
    })).describe("A preparation plan for the candidate to improve their skills and prepare for the interview effectively"),

    title: z.string().describe("the title of the job which the inteview report is generated")
})

async function generateInterviewReport(resume,selfDescription,jobDescription){
    const prompt=`Generate an interview report for a candidate with the following details:
            Resume:${resume}
            Self Description:${selfDescription}
            Job Description:${jobDescription}`

    let response
    for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
            response=await ai.models.generateContent({
                model:"gemini-3.5-flash-lite",
                contents:prompt,
                config:{
                    responseMimeType:"application/json",
                    responseJsonSchema:z.toJSONSchema(interviewReportSchema)

                }
            })
            break
        } catch (error) {
            if (error.status !== 503 || attempt === 2) {
                throw error
            }
            await new Promise(resolve => setTimeout(resolve, 1000 * (2 ** attempt)))
        }
    }

    const report=JSON.parse(response.text)
    return interviewReportSchema.parse(report)
}

module.exports=generateInterviewReport

 