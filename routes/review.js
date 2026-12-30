const express=require("express")
const router = express.Router({ mergeParams: true });
const { validateReview, isLoggedIn,isOwner, isReviewAuthor } = require("../middleware.js");
const asyncWrap=require("../utils/asyncWrap.js")
const Review=require("../models/reviews.js")
const Listing=require('../models/listing.js');
const ReviewController=require("../controllers/review.js")


//post route for reviews 
router.post(
    "/",
    isLoggedIn, 
    validateReview,
    asyncWrap(ReviewController.createReview)
);

router.delete("/:reviewId", isLoggedIn,isReviewAuthor, asyncWrap(ReviewController.destroyReview));

module.exports=router;