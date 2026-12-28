const express = require("express");
const router = express.Router();
const asyncWrap = require("../utils/asyncWrap.js");
const User=require("../models/user.js")
const passport=require("passport");
const { saveRedirectedUrl } = require("../middleware.js");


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
    req.login(registerUser,(err)=>{
        req.flash("success","Welcome to BookMyStay");
        return res.redirect("/listings")
    })
   console.log(registerUser);
   
})

router.get("/login",async(req,res)=>{
    res.render("../views/users/login.ejs")
    // res.send("get login working fine");
})

router.post("/login",saveRedirectedUrl,passport.authenticate('local',{failureFlash:true,failureRedirect:'/login'}),(req,res)=>{
    let redirectUrl=res.locals.redirectUrl || "/listings";
    req.flash("success","User logged in successfully");
    res.redirect(redirectUrl)
})

router.get("/logout",(req,res)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","User logout Succesfully")
        res.redirect("/listings");
    })
})

module.exports = router;