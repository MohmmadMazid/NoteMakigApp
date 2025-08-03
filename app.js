const express = require("express");
const app = express();
const port = 8080;

const path = require("path");
const ejs = require("ejs");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
const mongoose = require("mongoose"); // used for making connection with the backend
const note = require("./models/notesSchema");
const User = require("./models/userSchema");
const notesRoute = require("./routes/noteRoutes");
const userRoute = require("./routes/userRoutes");
const engine = require("ejs-mate");
app.engine("ejs", engine);
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cookieParser = require("cookie-parser");
const secretKey = "mySuperSecretKeyForAUthenticationAndAutharization";

app.use(cookieParser());
main()
  .then((res) => {
    console.log("database connected successfully");
  })
  .catch((err) => {
    console.log(
      "something went worong  during making the connection with data database or backend "
    );
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/MakeNote");
}
// replace with your key

app.use((req, res, next) => {
  const token = req.cookies.token;
  if (token) {
    try {
      const user = jwt.verify(token, secretKey);
      res.locals.user = user; // ✅ available as user in EJS
    } catch (err) {
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }

  next();
});

app.use("/", notesRoute);
app.use("/", userRoute);
app.get("/demo", (req, res) => {
  res.send("app is working fine");
});

app.get("/home", (req, res) => {
  res.render("home");
});

app.listen(port, () => {
  console.log("app is working on port no ", port);
});
