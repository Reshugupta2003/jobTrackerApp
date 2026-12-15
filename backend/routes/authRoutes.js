const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

const protect = require("../middleware/authMiddleware");



const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // we check here if user already exists or not
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // here after verification that this email is unique then create new user
    const newUser = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ message: "Server error", error: err.message });
  }
});


router.post("/login", async(req,res)=>{
  try{
    const {email, password}=req.body;
    
    const user = await User.findOne({email});
    if(!user){
    return  res.status(400).json({message: "Invalid credentials"});
    }
    
    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
    return  res.status(400).json({message: "Invalid credentials"});
    }

    const token = jwt.sign(
      {id: user._id},
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      user : {id:user.id, name:user.name, email: user.email}
    });
  }catch(err){
    res.status(400).json({message:"Server Error", error:err.message});
  }
});


// router.get("/profile", protect, async (req, res) => {
//   res.status(200).json({ message: "You are authorized", user: req.user });
// });


module.exports = router;