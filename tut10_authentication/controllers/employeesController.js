const employeeDB = {
  employees: require("../model/employees.json"),
  setEmployees: (data) => (this.employees = data)
};

// * @desc Get all employees
// * @route GET /employees
// * @access Public
const getAllEmployees = (req, res) => {
  res.json(employeeDB.employees);
};

// * @desc Get an employee
// * @route GET /employees/:id
// * @access Public
const getEmployee = (req, res) => {
  const employee = employeeDB.employees.find(
    (emp) => emp.id === parseInt(req.params.id)
  );
  if (!employee) {
    return res.status(404).json({ message: "Employee not found." });
  }
  res.json(employee);
};

// * @desc Create a new employee
// * @route POST /employees
// * @access Public
const createNewEmployee = (req, res) => {
  const newEmployee = {
    id: employeeDB.employees[employeeDB.employees.length - 1].id + 1 || 1,
    firstname: req.body.firstName,
    lastname: req.body.lastName
  };

  if (!newEmployee.firstname || !newEmployee.lastname) {
    return res
      .status(400)
      .json({ message: "First and last names are required." });
  }

  employeeDB.setEmployees([...employeeDB.employees, newEmployee]);
  res.status(201).json(employeeDB.employees);
};

// * @desc Update an employee
// * @route PUT /employees
// * @access Public
const updateEmployee = (req, res) => {
  const employee = employeeDB.employees.find(
    (emp) => emp.id === parseInt(req.body.id)
  );

  if (!employee) {
    return res.status(404).json({ message: "Employee not found." });
  }

  if (req.body.firstName) employee.firstname = req.body.firstName;
  if (req.body.lastName) employee.lastname = req.body.lastName;

  const filteredArray = employeeDB.employees.filter(
    (emp) => emp.id !== parseInt(req.body.id)
  );
  const unsortedArray = [...filteredArray, employee];
  employeeDB.setEmployees(
    unsortedArray.sort((a, b) => (a.id > b.id ? 1 : a.id < b.id ? -1 : 0))
  );
  res.json(employeeDB.employees);
};

// * @desc Delete an employee
// * @route DELETE /employees
// * @access Public
const deleteEmployee = (req, res) => {
  const employee = employeeDB.employees.find(
    (emp) => emp.id === parseInt(req.body.id)
  );
  if (!employee) {
    return res.status(404).json({ message: "Employee not found." });
  }
  const filteredArray = employeeDB.employees.filter(
    (emp) => emp.id !== parseInt(req.body.id)
  );
  employeeDB.setEmployees(filteredArray);
  res.json(employeeDB.employees);
};

// exports all the controller functions for use in routes
module.exports = {
  getAllEmployees,
  getEmployee,
  createNewEmployee,
  updateEmployee,
  deleteEmployee
};
