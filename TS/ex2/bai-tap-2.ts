// Exercise 2: Given the Person class below, create a getter for getting the full name
// of a person
class Person{
    constructor(public firstName: string, public lastName: string){}

    // Getter that returns the full name
    get fullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}