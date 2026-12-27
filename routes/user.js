const express = require("express");
const router = express.Router();
const asyncWrap = require("../utils/asyncWrap.js");
const User=require("../models/user.js")

//signup get route
router.get("/signup",async(req,res)=>{
    res.render("../views/users/signup.ejs")
    // res.send("get signup working fine");
})


//signup post route
router.post("/signup",async(req,res)=>{
   let {email,username,password}=req.body;
   const newUser=new User({email,username});
   const registerUser=await User.register(newUser,password);
   console.log(registerUser);
   req.flash("success",`Welcome ${username} to BookMyStay`);
   res.redirect("/listings");
})


module.exports = router;