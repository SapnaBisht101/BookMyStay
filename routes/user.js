const express = require("express");
const router = express.Router();
const asyncWrap = require("../utils/asyncWrap.js");

//signup get route
router.get("/signup",async(req,res)=>{
    res.send("get signup working fine");
})


//signup post route


module.exports = router;