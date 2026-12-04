const mongoose=require("mongoose")

async function connectToDB(){
 try{
  //  if (!process.env.MONGO_URI) {
  //   throw new Error("MONGO_URI is missing")
  //  }

   await mongoose.connect(process.env.MONGO_URI)
  
   console.log("connected to database")
 }
 catch(err){
  throw err
 }
}

module.exports = connectToDB