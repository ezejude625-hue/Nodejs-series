const express = require("express");
const router = express.Router();
const path = require("path");
const usersController = require("../../controllers/registerController");

router
  .route("/")
  .get(usersController.getAllUsers)
  .post(usersController.createNewUser)
  .put(usersController.updateUser)
  .delete(usersController.deleteUser);

router.route("/:id").get(usersController.getUser);

module.exports = router;
