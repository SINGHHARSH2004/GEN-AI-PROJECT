require("dotenv").config()

const app=require("./src/app")
const connectToDB=require("./src/config/database")
const dns = require("dns")
dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

async function startServer() {
    await connectToDB()

    app.listen(3000, () => {
        console.log("server is running")
    })
}

// startServer().catch((error) => {
//     console.error("Failed to start server:", error.message)
//     process.exitCode = 1
// }) 