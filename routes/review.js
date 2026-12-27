const express=require("express")
const router = express.Router({ mergeParams: true });
const { validateReview } = require("../middleware.js");
const asyncWrap=require("../utils/asyncWrap.js")
const Review=require("../models/reviews.js")
const Listing=require('../models/listing.js');


//post route for reviews 
router.post(
    "/",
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


router.delete("/:reviewId",asyncWrap((async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{
        $pull:{reviews:reviewId}
    });
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
})

))

module.exports=router;