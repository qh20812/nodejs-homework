// Exercise 3: Create a new class called Employee that extends Person and adds a
// new property called salary.

// Assume Person is available in the same module or imported
class Person{
    constructor(public firstName: string, public lastName: string){}
    get fullName(): string { return `${this.firstName} ${this.lastName}`; }
}

class Employee extends Person{
    constructor(firstName: string, lastName: string, public salary: number){
        super(firstName, lastName);
    }
}

// Example
const emp = new Employee('Alice', 'Smith', 50000);
console.log(emp.fullName); // Alice Smith
console.log(emp.salary); // 50000
