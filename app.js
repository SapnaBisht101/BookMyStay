require("dotenv").config();
const express=require('express');
const app=express();
const mongoose =require('mongoose');
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate")
const ExpressError=require("./utils/ExpressError.js")
const listingRoute=require("./routes/listing.js")
const reviewRoute=require("./routes/review.js")
const session=require("express-session")
const flash=require("connect-flash")
const passport=require("passport")
const localStrategy=require("passport-local")
const User=require("./models/user.js")
const userRoute=require("./routes/user.js")
const dburl=process.env.ATLASDB_URL
const { MongoStore } = require("connect-mongo");

const store= MongoStore.create({
     mongoUrl: dburl,
     crypto:{
        secret:process.env.SECRET
     },
     touchAfter:24*60*60
});

store.on("error",(err)=>{
    console.log("Error with MongoAtlas",err);
});


const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
}


const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(dburl);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views")); 
app.use(express.urlencoded({extended:true})
);
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate)
app.use(express.static(path.join(__dirname,"/public")))

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req, res, next) => {
    res.locals.MAP_TOKEN = process.env.MAP_TOKEN;
    next();
});


app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})

app.use("/listings",listingRoute);
app.use("/listings/:id/reviews",reviewRoute);
app.use("/",userRoute);


//creating a fake user
// app.get("/demouser", async (req,res)=>{
//     let fakeUser=new User({
//         email:"sapna@gmail.com",
//         username:"sapna",
//     });
//     let registeredUser= await User.register(fakeUser,"hellosapna");
//     res.send("user registered successfully")
// })



// app.get("/",(req,res)=>{
//     res.send('i  am root');
// });

app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError(404,"Page not found"))
});
app.use((err, req, res, next) => {
    console.log("========== ACTUAL ERROR ==========");
    console.log(err);
    console.log("Error message:", err.message);
    console.log("Error name:", err.name);
    console.log("Error stack:", err.stack);
    console.log("===================================");

    const statusCode = err.statusCode || err.status || 500;
    const message = err.message || "Something went wrong";

    res.status(statusCode).send(message);
});

app.listen(8080,()=>{
    console.log('server is running on port 8080');  
});