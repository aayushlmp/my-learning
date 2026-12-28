//In JavaScript, an Object is a collection of key-value pairs (properties and methods) used to 
// store keyed collections and complex entities. Except for primitives (string, number, boolean, null, undefined, symbol, bigint), 
// almost everything in JavaScript—including arrays, functions, and regular expressions—is fundamentally 
// an object under the hood.
const obj = {};
const newoObj = new Object()
// 1. Creation & Memory Architecture
// Object Literals vs. Constructor Functions
// Literal syntax: const obj = { name: "Alice" }; (Most common, clean syntax).

// Object constructor / Object.create(): Used when explicit dynamic dynamic delegation 
// or specific prototype assignment is needed.
// Primitive vs. Reference Types
// Primitives: Stored by value
let a = 10;
let b = a;
b = 20; // 'a' remains 10

// Objects: Stored by reference in heap memory
let obj1 = { name: "Alice" };
let obj2 = obj1; // Both variables hold the same memory address pointer
obj2.name = "Bob"; 

console.log(obj1.name); // Output: "Bob"
// 2. Deep Dive: Property Descriptors
// Every property in a JavaScript object is not just a key-value pair; 
// it contains an internal Property Descriptor dictionary that defines how the property behaves.
const user = { name: "Charlie" };
console.log(Object.getOwnPropertyDescriptor(user, 'name'));
/* Output:
{
  value: 'Charlie',
  writable: true,
  enumerable: true,
  configurable: true
}
*/
// Creating an immutable/hidden property or constant that can not changed like Math.PI
const myObj = {p1: 32.23222};
Object.defineProperty(myObj, 'p1', {
    writable: false,     // Cannot be overwritten
    enumerable: false,   // Will not show up in loops/Object.keys()
    configurable: false  // Cannot be deleted or modified
})
myObj.p1 = 36.233232323;
console.log(myObj)// // Output: 32.23222

const car = { 
    brand: "Tesla", 
    model: "Model 3", 
    year: 2024,
    getCarDetails() {
        return `The car brand is ${this.brand}, model ${this.model} and ${this.year}`;
    }
};
const car2 = Object.create(car);
console.log(Object.getPrototypeOf(car2) === car)