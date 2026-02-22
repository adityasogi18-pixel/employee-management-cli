const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let employees = [];

function menu() {
  console.log("\n===== Employee Management System =====");
  console.log("1. Add Employee");
  console.log("2. View Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Choose option: ", handleMenu);
}

function handleMenu(choice) {
  switch (choice) {
    case "1":
      addEmployee();
      break;
    case "2":
      viewEmployees();
      break;
    case "3":
      updateEmployee();
      break;
    case "4":
      deleteEmployee();
      break;
    case "5":
      rl.close();
      break;
    default:
      console.log("Invalid choice");
      menu();
  }
}

function addEmployee() {
  rl.question("Enter ID: ", id => {
    rl.question("Enter Name: ", name => {
      rl.question("Enter Department: ", dept => {
        rl.question("Enter Salary: ", salary => {

          employees.push({
            id,
            name,
            dept,
            salary
          });

          console.log("Employee Added Successfully!");
          menu();
        });
      });
    });
  });
}

function viewEmployees() {
  console.log("\nEmployee List:");
  console.table(employees);
  menu();
}

function updateEmployee() {
  rl.question("Enter Employee ID to update: ", id => {

    const emp = employees.find(e => e.id === id);

    if (!emp) {
      console.log("Employee not found");
      return menu();
    }

    rl.question("New Name: ", name => {
      rl.question("New Department: ", dept => {
        rl.question("New Salary: ", salary => {

          emp.name = name;
          emp.dept = dept;
          emp.salary = salary;

          console.log("Employee Updated!");
          menu();
        });
      });
    });
  });
}

function deleteEmployee() {
  rl.question("Enter Employee ID to delete: ", id => {

    employees = employees.filter(e => e.id !== id);

    console.log("Employee Deleted!");
    menu();
  });
}

menu();