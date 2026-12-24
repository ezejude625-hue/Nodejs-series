const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");
const corsOptions = require("./config/corsOptions");
const { logger } = require("./middleware/logEvents");
const errorHandler = require("./middleware/errorHandler");

const PORT = process.env.PORT || 3500;

// cusom middleware logger
app.use(logger);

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

//* Route Handlers
// A new route handler for the subdir routes
app.use("/", require("./routes/root"));
app.use("/employees", require("./routes/api/employees"));

// app.all("*", (req, res) => res.status(404).sendFile(path.join(__dirname, "views", "404.html")));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});

app.use(errorHandler);

app.listen(PORT, () => console.log(`Server Running on port ${PORT}`));
