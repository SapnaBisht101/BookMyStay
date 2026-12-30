const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const asyncWrap = require("../utils/asyncWrap.js");
const { validateListing, isLoggedIn, isOwner } = require("../middleware.js");
const Review = require("../models/reviews.js");
const ListingController = require("../controllers/listing.js");
const multer=require("multer")
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router
  .route("/")
  .get(asyncWrap(ListingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    asyncWrap(ListingController.createListing)
);
  
  
  
  //new route
  router.get("/new", isLoggedIn, ListingController.addListing);


router
  .route("/:id")
  .get(asyncWrap(ListingController.showListing))
  .delete(
    isLoggedIn,
    isOwner,
    asyncWrap(ListingController.destroyListing)
  )
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    asyncWrap(ListingController.updateListing));

//editroute
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  asyncWrap(ListingController.editListing)
);

module.exports = router;
