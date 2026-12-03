const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");
const { logger } = require("./middleware/logEvents");
const errorHandler = require("./middleware/errorHandler");

const PORT = process.env.PORT || 3500;

// cusom middleware logger
app.use(logger);

const whiteList = [
  "https://www.yoursite.com",
  "http://127.0.0.1:5500",
  "http://localhost:3500"
];

// after development remove the OR operator and the NOT origin check, this is only for development purposes
const corsOptions = {
  origin: (origin, callback) => {
    if (whiteList.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  optionSuccessStatus: 200
};

// Cross Origin Resource Sharing
app.use(cors(corsOptions));

//* Built in Middlewares

/*
  This middleware is used for form data
  'Content-Type: application/x-www-form-urlencoded'
*/
app.use(express.urlencoded({ extended: false }));

/*
  This middleware is used for json data
  'Content-Type: application/json'
*/
app.use(express.json());

/*
  This middleware is used to render static files like 'css'
*/

app.use(express.static(path.join(__dirname, "/public")));

app.get(["/", "/index", "/index.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get(["/new-page", "/new-page.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "views", "new-page.html"));
});

app.get(["/old-page", "/old-page.html"], (req, res) => {
  res.redirect(301, "new-page.html"); //* 302 by default
});

// app.all("*", (req, res) => res.status(404).sendFile(path.join(__dirname, "views", "404.html")));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});

app.use(errorHandler);

//? ROUTE CHAINING

//! Part One

app.get(
  ["/hello", "/hello.html"],
  (req, res, next) => {
    console.log("Attempting to call the next function");
    next();
  },
  (req, res) => {
    res.send("Hello World!");
  }
);

//! Part Two

const one = (req, res, next) => {
  console.log("one");
  next();
};
const two = (req, res, next) => {
  console.log("two");
  next();
};
const three = (req, res) => {
  console.log("three");
};

app.get(["/hello", "/hello.html"], [one, two, three]);

app.listen(PORT, () => console.log(`Server Running on port ${PORT}`));
