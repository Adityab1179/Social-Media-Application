const express=require("express")
const createPosts=require("../controller/post.controller")
const postRouter=express.Router();
postRouter.get("/post",createPosts)

module.exports=postRouter
