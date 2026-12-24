const express=require('express');
const app=express();
const mongoose =require('mongoose');
const Listing=require('./models/listing.js');
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate")
const asyncWrap=require("./utils/asyncWrap.js")
const ExpressError=require("./utils/ExpressError.js")
const { validateListing } = require("./middleware.js");
const { validateReview } = require("./middleware.js");

const Review=require("./models/reviews.js")

const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views")); 
app.use(express.urlencoded({extended:true})
);
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate)
app.use(express.static(path.join(__dirname,"/public")))


app.get("/",(req,res)=>{
    res.send('i  am root');
});

app.get("/listings",async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
});
    //new route
    app.get("/listings/new",(req,res)=>{
        res.render("listings/new.ejs")
    });

app.get("/listings/:id",async(req,res)=>{
    let {id}=req.params;
   const listing=await Listing.findById(id).populate("reviews");
   res.render("listings/show.ejs",{listing});
});

//create route
app.post("/listings",asyncWrap(async (req,res) => {

    let listing = req.body;

    const newListing = new Listing(req.body.listing );

    await newListing.save();

    res.redirect("/listings");

    console.log(listing);
}));


//editroute
app.get("/listings/:id/edit",async (req,res)=>{
    let {id}=req.params;
   const listing=await Listing.findById(id);
   res.render("listings/edit.ejs",{listing});
});


//update route
app.put("/listings/:id",async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect("/listings");
});

//delete route
app.delete("/listings/:id",async (req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/Listings");  
});

//post route for reviews 
app.post(
    "/listings/:id/reviews",
    validateReview,
    asyncWrap(async (req, res) => {

        let listing = await Listing.findById(req.params.id);

        let newReview = new Review(req.body.review);

        await newReview.save();

        listing.reviews.push(newReview._id);

        await listing.save();

        res.redirect(`/listings/${listing._id}`);
    })
);
// app.get("/testListing",async (req,res)=>{
//     let sampleListing=new Listing({
//         title:"My New Villa",
//         description:"By the beach",
//         price:1200,
//         location:"California",
//         country:"USA"
//     });
//    await sampleListing.save();
//    console.log("successfull testing");
//    res.send("sample listing saved");
// });

app.all("/{*splat}",(req,res,next)=>{
    next(new ExpressError(404,"Page not found"))
});

app.use((err,req,res,next)=>{
    let {status=500, message="Something went wrong"}=err;
    res.status(status).send(message);
});


app.listen(8080,()=>{
    console.log('server is running on port 8080');  
});