const userDB = {
  users: require("../model/users.json"),
  setUsers: (data) => (this.users = data)
};

const fsPromises = require("fs").promises;
const path = require("path");
const bcrypt = require("bcrypt");

const handleNewUser = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }
  // check for duplicate email
  const duplicate = userDB.users.find((user) => user.email === email);
  if (duplicate) {
    return res.status(409).json({ message: "Email already exists." }); //Conflict
  }

  try {
    // encrypt the password
    const hashedPassword = await bcrypt.hash(password, 10);
    // create and store the new user
    const newUser = {
      id: userDB.users[userDB.users.length - 1].id + 1 || 1,
      name: name,
      email: email,
      password: hashedPassword
    };
    userDB.setUsers([...userDB.users, newUser]);
    res.status(201).json(userDB.users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// * @desc Get all users
// * @route GET /users
// * @access Public
const getAllUsers = (req, res) => {
  res.json(userDB.users);
};

// * @desc Get a user
// * @route GET /users/:id
// * @access Public
const getUser = (req, res) => {
  const user = userDB.users.find((emp) => emp.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }
  res.json(user);
};

// * @desc Create a new user
// * @route POST /users
// * @access Public
const createNewUser = (req, res) => {
  const newUser = {
    id: userDB.users[userDB.users.length - 1].id + 1 || 1,
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  };

  if (!newUser.name || !newUser.email || !newUser.password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  userDB.setUsers([...userDB.users, newUser]);
  res.status(201).json(userDB.users);
};

// * @desc Update a user
// * @route PUT /users
// * @access Public
const updateUser = (req, res) => {
  const user = userDB.users.find((emp) => emp.id === parseInt(req.body.id));

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  if (req.body.password) user.password = req.body.password;

  const filteredArray = userDB.users.filter(
    (emp) => emp.id !== parseInt(req.body.id)
  );
  const unsortedArray = [...filteredArray, user];
  userDB.setUsers(
    unsortedArray.sort((a, b) => (a.id > b.id ? 1 : a.id < b.id ? -1 : 0))
  );
  res.json(userDB.users);
};

// * @desc Delete a user
// * @route DELETE /users
// * @access Public
const deleteUser = (req, res) => {
  const user = userDB.users.find((emp) => emp.id === parseInt(req.body.id));
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }
  const filteredArray = userDB.users.filter(
    (emp) => emp.id !== parseInt(req.body.id)
  );
  userDB.setUsers(filteredArray);
  res.json(userDB.users);
};

// exports all the controller functions for use in routes
module.exports = {
  getAllUsers,
  getUser,
  createNewUser,
  updateUser,
  deleteUser
};
