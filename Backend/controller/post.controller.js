const cloudinary = require("cloudinary").v2;
const jwt=require("jsonwebtoken")
const postModel=require("../models/posts.model")
const uploadResult=require("../config/cloudinary")
const createPost = async (req, res) => {
    const {caption}=req.body
    if(!caption){
        return res.status(404).json({
            message:"caption is required"
        })
    }
    const {token}=req.cookies
    if(!token){
        return res.status(401).json({
            message:"Unauthorised access"
        })
    }
    const isVerified=jwt.verify(token,process.env.JWT_SECRET)
    if(!isVerified){
        return res.status(401).json({
            message:"token validation failed"
        })
    }
    const newPost=postModel.create({
        caption,
        userId:isVerified.id
    })
    return res.status(201).json({
        message:"image created successfully",
        newPost:newPost
    })
};

module.exports = createPost;
