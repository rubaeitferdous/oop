"use strict";
/*
name, email, marks
*/
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    name; // = "Rafi"
    email; // = "rafi@gmail.com"
    age; //= 16
    marks; // = 100
    // constructor  -->  special type of method
    constructor(name, email, age, marks) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.marks = marks;
    }
}
// instantiate
const rafi = new Student("Rafi", "rafi@gmail.com", 16, 100);
const sadia = new Student("Sadia", "sadia@gmail.com", 15, 99);
console.log(rafi, sadia);
//# sourceMappingURL=class.js.map