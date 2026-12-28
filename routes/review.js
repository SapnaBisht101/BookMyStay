const express=require("express")
const router = express.Router({ mergeParams: true });
const { validateReview, isLoggedIn,isOwner, isReviewAuthor } = require("../middleware.js");
const asyncWrap=require("../utils/asyncWrap.js")
const Review=require("../models/reviews.js")
const Listing=require('../models/listing.js');


//post route for reviews 
router.post(
    "/",
    isLoggedIn, 
    validateReview,
    asyncWrap(async (req, res) => {

        let listing = await Listing.findById(req.params.id);

        let newReview = new Review(req.body.review);

        newReview.author = req.user._id;
        await newReview.save();


        listing.reviews.push(newReview._id);

        await listing.save();

        res.redirect(`/listings/${listing._id}`);
    })
);

router.delete("/:reviewId", isLoggedIn,isReviewAuthor, asyncWrap(async (req, res) => {

    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, {
        $pull: {
            reviews: reviewId
        }
    });

    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted!");

    res.redirect(`/listings/${id}`);

}));

module.exports=router;