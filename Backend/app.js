const express=require("express");
const cookieParser=require("cookie-parser")
const authRoutes=require("./routes/auth.routes")
const postRoutes=require("./routes/post.routes")
const multer=require("multer")
const upload=multer({storage:multer.memoryStorage()})
const app=express();
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRoutes)
// console.log(Object.keys(process.env));
app.use("/api/",upload.single("image"),postRoutes)
module.exports=app