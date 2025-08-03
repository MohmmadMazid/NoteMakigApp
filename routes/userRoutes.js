const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");

const secretKey = "mySuperSecretKeyForAUthenticationAndAutharization";

//login validate middleware
const isLoggedIn = (req, res, next) => {
  const token = req.cookies.token;
  if (token) {
    let user = jwt.verify(token, secretKey);
    req.user = user;
  } else {
    return res.redirect("/user/login");
  }

  console.log(token);
  return next();
};

router.get("/user/login", (req, res) => {
  res.render("loginPage.ejs");
});
router.get("/user/signup", (req, res) => {
  res.render("signUpPage.ejs");
});

//signupRote

router.post("/user/signup", async (req, res) => {
  let { username, email, password } = req.body.login;
  let user = await User.findOne({ username: username });
  console.log(user);
  if (user) {
    console.log("user exists allready");
    res.send("user all ready registered");
    return;
  }
  const salt = await bcrypt.genSalt(10);

  const hashedPassword = await bcrypt.hash(password, salt);
  let newUser = new User({
    username: username,
    email: email,
    password: hashedPassword,
  });
  await newUser.save();
  res.send("user registered successfully");
});

router.post("/user/login", async (req, res) => {
  let { username, password } = req.body.login;
  console.log(req.body.login.username);
  let user = await User.findOne({ username: username });
  if (!user) {
    res.redirect("/user/signup");
    console.log("you must signup first");
    return;
  }
  const userpassword = await bcrypt.compare(password, user.password);
  if (!userpassword) {
    return res.redirect("/user/signup");
  }
  const token = jwt.sign(
    { username: user.username, userid: user._id },
    secretKey,
    {
      expiresIn: 60 * 60,
    }
  );
  res.cookie("token", token, token, {
    httpOnly: true,
    // secure: true, // only works on HTTPS
    maxAge: 60 * 60 * 1000, // 1 hour
  });
  // res.json({ token: token });
  res.redirect("/notes");
});

router.get("/user/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/user/signup");
});

module.exports = router;
