require('dotenv').config();
const app=require("./app")
const connectDb=require("./config/DatabaseConnection")
connectDb();
app.listen(3000,(req,res)=>{
    console.log("server started successfully")
})