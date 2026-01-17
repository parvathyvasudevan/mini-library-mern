const express = require('express');
const bcrypt = require('bcrypt')

const jwt = require('jsonwebtoken');

const User= require("../db/Models/user");
const router = express.Router();
router.post("/user/signup", async(req,res)=>{
  console.log("Signup Request Received:", req.body);
  try{
    const{email,password,confirmpassword,name}=req.body
    
    if (!name || !email || !password || !confirmpassword) {
      console.log("Missing fields");
      return res.status(400).json({message:"All fields are required"});
    }

    const user = await User.findOne({email,role:"USER"})
    if(user){
      console.log("User already exists");
     return res.status(400).json({message:"User Already Exist in database"})
    }

    if(password!=confirmpassword){
      console.log("Password mismatch");
      return res.status(400).json({message:"mismatch password"})
    }

    console.log("Creating user...");
    const dbresponse = await User.create({...req.body,role:"USER"})
    console.log("User created:", dbresponse._id);
    return res.status(201).json({message:"Signed up Successfully"})

  }
  catch(e){
    console.error("Signup Error:", e);
    return res.status(500).json({message: e.message})
  }
})
router.post("/user/login",async(req,res)=>{
  try{
    const {email,password}= req.body;
    const user = await User.findOne({email,role:"USER"})
    if(!user){
     return res.status(400).json({message:"invalid value"})
    }
    const matching= await bcrypt.compare(password,user.password);
    if(!matching){
       return res.status(400).json({message:"Invalid User"})
    }
    const secret = "wefefefegvefwerewrrr"
    const token =jwt.sign({id:user._id,email:user.email,role:user.role},secret
  ,{expiresIn:"7d"})
    return res.status(200).json({
      message: "Login Successfully",
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role }
    })

  }
  catch(e){
     return res.status(500).json({error:e.message})

  }
})

module.exports = router