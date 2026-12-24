const path = require("path");
const { logEvents } = require("./logEvents");

const errorHandler = (err, req, res, next) => {
  logEvents(`${err.name}: ${err.message}`, "errLog.log");
  console.error(err.stack);
  res.status(500).sendFile(path.join(__dirname, "..", "views", "500.html"));
};

module.exports = errorHandler;
