
const express = require("express");
const router = express.Router();

const passport = require("passport");

const asyncWrap = require("../utils/asyncWrap.js");

const {
    saveRedirectedUrl
} = require("../middleware.js");

const UserController = require("../controllers/user.js");

// SIGNUP ROUTES
router.route("/signup")
    .get(UserController.renderSignupForm)
    .post(asyncWrap(UserController.signup));

// LOGIN ROUTES
router.route("/login")
    .get(UserController.renderLoginForm)
    .post(
        saveRedirectedUrl,
        passport.authenticate("local", {
            failureFlash: true,
            failureRedirect: "/login"
        }),
        UserController.login
    );

// LOGOUT ROUTE
router.get(
    "/logout",
    UserController.logout
);

module.exports = router;
