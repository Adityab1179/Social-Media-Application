const mongoose = require("mongoose");
const userModel = require("../models/user.model");
const bcrypt =require("bcrypt")
const jwt=require('jsonwebtoken')
const signUpUser = async (req, res) => {
    console.log(req.body)
  const { fullName, username, email, password } = req.body;
  if (!fullName || !username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const user = await userModel.findOne({ $or: [{ email }, { username }] });
  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await userModel.create({
    fullName,
    username,
    email,
    password: hashedPassword,
  });
  const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
   res.cookie("token",token)
  return res
    .status(201)
    .json({ message: "User created successfully", token });
};


const logInUser = async (req, res) => {
  const { email, password, username } = req.body;
  if ((!email && !username) || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const user = await userModel.findOne({ $or: [{ email }, { username }] });
  if (!user) {
    return res.status(400).json({ message: "User does not exist" });
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
  res.cookie("token",token)
  return res
    .status(200)
    .json({ message: "User logged in successfully", token });
};


module.exports = { signUpUser, logInUser };
