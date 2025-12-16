// Exercise 5: Given the data below, define an interface for representing
// employees:

interface Address {
    street: string;
    city: string;
    zipCode: number;
}

interface Employee {
    name: string;
    salary: number;
    address: Address;
}

const employee: Employee = {
    name: 'John Smith',
    salary: 55_000,
    address: {
        street: 'Flinders st',
        city: 'Melbourne',
        zipCode: 3144,
    },
};

// Helper to print employee info
function printEmployee(emp: Employee): void {
    console.log(`Name: ${emp.name}`);
    console.log(`Salary: ${emp.salary}`);
    console.log(`Address: ${emp.address.street}, ${emp.address.city} (${emp.address.zipCode})`);
}

printEmployee(employee);
