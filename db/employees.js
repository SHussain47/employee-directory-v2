const employees = [
  { id: 1, name: "Carolynn McGinlay" },
  { id: 2, name: "Lodovico Filon" },
  { id: 3, name: "Jefferey Wahlberg" },
  { id: 4, name: "Kayley Tures" },
  { id: 5, name: "Rickard Carver" },
  { id: 6, name: "Michael Stryde" },
  { id: 7, name: "Averell Santino" },
  { id: 8, name: "Constantina Connue" },
  { id: 9, name: "Verile Bondesen" },
  { id: 10, name: "Gwen Grollmann" },
];

export function addEmployee(newEmployeeName) {
  // Protect against deletion and duplicate ID
                          //(find max in(map and spread employee id into new array)) (then add 1)          
  const newId = employees.length ? Math.max(...employees.map(employee => employee.id)) + 1 : 1;
  const newEmployee = {
    id: employees.length + 1,
    name: newEmployeeName
  }
  employees.push(newEmployee);
  return newEmployee;
}

/* WARNING: this must remain the default export in order for the tests to work! */
export default employees;
