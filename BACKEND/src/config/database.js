const mongoose=require("mongoose")
const dns=require("node:dns")

async function connectToDB(){
     const mongoUri = process.env.MONGO_URI

     if (!mongoUri) {
         throw new Error("MONGO_URI is missing from BACKEND/.env")
     }

     dns.setServers(["1.1.1.1", "8.8.8.8"])

     await mongoose.connect(mongoUri, {
         serverSelectionTimeoutMS:10000
     })

     console.log("Connected to MongoDB")
}

module.exports = connectToDB