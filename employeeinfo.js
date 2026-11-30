class Employee{
        constructor(name,department){
        this.name = name;
        this.department = department;
    }
    #salary = 45000;   // Private property
    displaySalary(){
        console.log("Salary: ",this.#salary);
    }
}
let emp1= new Employee("Arun","Automation");
 
// Printing public properties
console.log("Employee Name: " , emp1.name);
console.log("Department: " , emp1.department);

emp1.displaySalary();


/*class Employee {
    // Private property
    #salary;

    constructor(name, department, salary) {
        this.name = name;               // Public property
        this.department = department;   // Public property
        this.#salary = salary;          // Private property
    }

    // Method to display private salary
    displaySalary() {
        console.log("Salary: " + this.#salary);
    }
}

// Create object
const emp1 = new Employee("Arun", "Automation", 45000);

// Display public properties
console.log("Employee Name: " + emp1.name);
console.log("Department: " + emp1.department);

// Display private property through method
emp1.displaySalary();*/
