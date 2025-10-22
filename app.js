import express from "express";
const app = express();
export default app;

import employees, { addEmployee } from "#db/employees";

app.use(express.json());

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
app.route("/employees/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

app.route("/employees/:id").get((req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

app.route("/employees").post((req, res) => {
  const employee = req.body;

  if (!employee) {
    return res.status(400).json({ Error: "Body is required" });
  }

  if (!employee.name) {
    return res.status(400).json({ Error: "Name is required" });
  }

  const newEmployee = addEmployee(employee.name);
  res.status(201).json({
    id: newEmployee.id,
    name: newEmployee.name,
  });
});
