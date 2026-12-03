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

app.use("/", express.static(path.join(__dirname, "/public")));
app.use("/subdir", express.static(path.join(__dirname, "/public")));

//* Route Handlers
// A new route handler for the subdir routes
app.use("/", require("./routes/root"));
app.use("/subdir", require("./routes/subdir"));
app.use("/employees", require("./routes/api/employees"));

// app.all("*", (req, res) => res.status(404).sendFile(path.join(__dirname, "views", "404.html")));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});

app.use(errorHandler);

app.listen(PORT, () => console.log(`Server Running on port ${PORT}`));
