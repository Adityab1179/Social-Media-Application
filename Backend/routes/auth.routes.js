const exxpress = require("express");
const router = exxpress.Router();
const {signUpUser,logInUser}=require("../controller/auth.controller")
router.post("/signup",signUpUser)
router.get("/login",logInUser)

module.exports=router