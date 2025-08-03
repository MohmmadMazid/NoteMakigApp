const mongoose = require("mongoose");
const User = require("./userSchema");
const { Schema } = mongoose;

const notesSchema = new mongoose.Schema({
  heading: {
    type: String,
  },
  title: {
    type: String,
  },
  content: {
    type: String,
    reqired: true,
  },
  date: {
    type: Date,
    default: Date.now(),
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const note = mongoose.model("note", notesSchema);

module.exports = note;
