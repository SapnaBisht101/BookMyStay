
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const geocodingClient = require("../utils/mapbox.js");

// INDEX ROUTE
module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

// NEW FORM ROUTE
module.exports.addListing = (req, res) => {
  res.render("listings/new.ejs");
};

// SHOW ROUTE
module.exports.showListing = async (req, res) => {
  let { id } = req.params;

  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
};

// CREATE ROUTE
module.exports.createListing = async (req, res) => {

    // 1. Get form data
    const newListing = new Listing(req.body.listing);

    // 2. Assign owner
    newListing.owner = req.user._id;

    // 3. Upload image details
    if (req.file) {
        newListing.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }

    // 4. Forward Geocoding
    let response = await geocodingClient
        .forwardGeocode({
            query: `${req.body.listing.location}, ${req.body.listing.country}`,
            limit: 1
        })
        .send();

    // 5. Check whether location was found
    if (response.body.features.length === 0) {
        req.flash("error", "Location not found! Please enter a valid location.");
        return res.redirect("/listings/new");
    }

    // 6. Store GeoJSON geometry
    newListing.geometry = response.body.features[0].geometry;

    // 7. Save listing
    await newListing.save();

    req.flash("success", "New Listing Created!");
    res.redirect(`/listings/${newListing._id}`);
};



// EDIT FORM ROUTE
module.exports.editListing = async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;

    let editImageUrl = originalImageUrl.replace(
        "/upload",
        "/upload/w_250,e_blur:10"
    );

    res.render("listings/edit.ejs", {
        listing,
        editImageUrl
    });
};

// UPDATE ROUTE

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { runValidators: true, new: true }
    );

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }

    // Check if user uploaded a new image
    if (req.file) {
        let url = req.file.path;
        let filename = req.file.filename;

        listing.image = { url, filename };

        await listing.save();
    }

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
};


// DELETE ROUTE
module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;

  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  // Delete all related reviews
  await Review.deleteMany({
    _id: { $in: listing.reviews },
  });

  // Delete listing
  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing deleted successfully!");
  res.redirect("/listings");
};
