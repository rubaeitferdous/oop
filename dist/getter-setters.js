"use strict";
//parent class/super class
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    _name;
    _age;
    _email;
    constructor(name, age, email) {
        this._name = name;
        this._age = age;
        this._email = email;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (value < 0 || value > 100) {
            throw new Error("Age is not valid");
        }
        this._age = value;
    }
}
//child class
class Student extends User {
    // private _name: string
    // private _age: number
    // private _email: string
    _fee;
    constructor(name, age, email, fee) {
        super(name, age, email);
        //     this._name = name
        //     this._age = age
        //     this._email = email
        this._fee = fee;
    }
}
const student = new Student("himel", 21, "rubaeitferdous@gmail.com", 50);
const user = new User("abul", 22, "abul@gmail.com");
// user.age = 30;
// user._age = 33
// console.log(user.age);
console.log(student);
//# sourceMappingURL=getter-setters.js.map