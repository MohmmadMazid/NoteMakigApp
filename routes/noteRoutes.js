const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Note = require("../models/notesSchema");
const User = require("../models/userSchema");
const secretKey = "mySuperSecretKeyForAUthenticationAndAutharization";
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");
const { Schema } = mongoose;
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

router.get("/notes/makeNote", isLoggedIn, (req, res) => {
  res.render("makeNotepage.ejs");
});

router.post("/new/note/:id", isLoggedIn, async (req, res) => {
  // console.log(req.body);
  // console.log(req.params.id);
  let note = req.body.note;
  let data = await new Note(req.body.note);
  data.createdBy = req.params.id;
  await data.save();
  res.send("note created successfuly");
  res.redirect("/notes");
});

router.get("/notes", async (req, res) => {
  let data = await Note.find();
  // console.log("all notes  here");
  // console.log(data);
  res.render("allnotes.ejs", { data: data });
});

router.get("/note/edit/:id", async (req, res) => {
  let { id } = req.params;
  console.log(id);
  let data = await Note.findById(id).populate("createdBy");
  res.render("editNote.ejs", { data: data });
  console.log(data);
});
router.put("/note/edit/:id", async (req, res) => {
  let { id } = req.params;
  let data = req.body.note;
  let updatadata = await Note.findByIdAndUpdate(id, data);
  console.log(data);
  console.log(data);
  res.redirect("/notes");
});

//users notes;

router.get("/note/user/Allnotes/:id", async (req, res) => {
  const userId = req.params.id;
  try {
    const data = await Note.find({
      createdBy: userId,
    }).populate("createdBy");
    // console.log(note);
    res.render("mynote.ejs", { data });
  } catch (err) {
    console.log("Error fetching notes:", err);
    res.status(500).send("Something went wrong");
  }
});

router.get("/note/delete/:id", async (req, res) => {
  let { id } = req.params;
  let deletedata = await Note.findByIdAndDelete(id);
  console.log("note deleted ");
  res.redirect("/notes");
});
module.exports = router;
