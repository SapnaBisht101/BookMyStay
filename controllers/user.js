
const User = require("../models/user.js");
const passport = require("passport");

// RENDER SIGNUP FORM
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// SIGNUP USER
module.exports.signup = async (req, res, next) => {
    try {
        let { email, username, password } = req.body;

        const newUser = new User({
            email,
            username
        });

        const registerUser = await User.register(newUser, password);

        req.login(registerUser, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome to BookMyStay!");
            return res.redirect("/listings");
        });

    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
};

// RENDER LOGIN FORM
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

// LOGIN USER
module.exports.login = (req, res) => {
    req.flash("success", "User logged in successfully!");

    let redirectUrl = res.locals.redirectUrl || "/listings";

    res.redirect(redirectUrl);
};

// LOGOUT USER
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.flash("success", "User logged out successfully!");
        res.redirect("/listings");
    });
};
