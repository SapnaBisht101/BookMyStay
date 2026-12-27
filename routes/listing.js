const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const asyncWrap = require("../utils/asyncWrap.js");
const { validateListing } = require("../middleware.js");
const Review = require("../models/reviews.js");

router.get(
  "/",
  asyncWrap(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
  }),
);
//new route
router.get("/new", (req, res) => {
  res.render("listings/new.ejs");
});

router.get(
  "/:id",
  asyncWrap(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");

    if (!listing) {
      req.flash("error", "Listing does not exist!");

      return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
  }),
);

//create route
router.post(
  "/",
  validateListing,
  asyncWrap(async (req, res) => {
    const newListing = new Listing(req.body.listing);

    await newListing.save();

    req.flash("success", "New Listing Created");
    res.redirect("/listings");

    console.log(listing);
  }),
);

//editroute
router.get(
  "/:id/edit",
  asyncWrap(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing does not exist!");

      return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { listing });
  }),
);

//update route
router.put("/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  req.flash("success", "Listing updated successfully!");

  res.redirect("/listings");
});

//delete route
router.delete(
  "/:id",
  asyncWrap(async (req, res) => {
    let { id } = req.params;

    // Find listing
    let listing = await Listing.findById(id);

    // Delete all related reviews
    await Review.deleteMany({
      _id: { $in: listing.reviews },
    });

    // Delete listing
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully!");

    res.redirect("/listings");
  }),
);

module.exports = router;
