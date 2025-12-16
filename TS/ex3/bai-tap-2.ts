// 2. When compiling the following piece of code, we get an error saying ‘Property name
// does not exist on type T’. How can we solve this problem?

// Original (causes error):
// function printName<T>(obj: T){
//     console.log(obj.name) // Error: Property 'name' does not exist on type 'T'.
// }

function printName<T extends { name: string }>(obj: T): void {
    console.log(obj.name);
}

printName({ name: 'Alice', age: 30 });
const person = { name: 'Bob' };
printName(person);

interface HasName { name: string; }
function printName2<T extends HasName>(obj: T): void {
    console.log(obj.name);
}

function printProp<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}
console.log(printProp({ name: 'Carol', age: 25 }, 'name'));
