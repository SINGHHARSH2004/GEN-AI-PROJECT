require("dotenv").config()

const app=require("./src/app")
const connectToDB=require("./src/config/database")

async function startServer() {
    await connectToDB()

    app.listen(3000, () => {
        console.log("server is running")
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.message)
    process.exitCode = 1
})