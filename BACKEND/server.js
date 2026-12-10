require("dotenv").config()


// importing the app from src/app.js
const app=require("./src/app")

// importing the connectToDB function from src/config/database.js
const connectToDB=require("./src/config/database")

const invokeGeminiAi=require("./src/services/ai.services")
invokeGeminiAi()
// starting the server after connecting to the database
async function startServer() {
    await connectToDB()

    app.listen(3000, () => {
        console.log("server is running")
    })
}

// handling any errors that occur during server startup
// startServer().catch((error) => {
//     console.error("Failed to start server:", error.message)
//     process.exitCode = 1
// })