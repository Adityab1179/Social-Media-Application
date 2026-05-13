const mongoose=require("mongoose")
const connectDb=async()=>{
   await mongoose.connect(process.env.MONGODB_URL)
   .then(()=>{
    console.log("Database Connected Succesfully")
   })
   .catch(()=>{
    console.log("Database is not connected")
   })

}

module.exports=connectDb