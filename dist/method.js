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
    getInfo() {
        const info = `Name: ${this.name}\nEmail: ${this.email}`;
        return info;
    }
}
// instantiate
// const rafi = new Student("Rafi", "rafi@gmail.com", 16, 100)
// const sadia = new Student("Sadia", "sadia@gmail.com", 15, 99)
// console.log(rafi.getInfo(), sadia.getInfo());
/*
title:
sold:



*/
class ChaShop {
    title;
    soldItems = [];
    constructor(title) {
        this.title = title;
    }
    buy(name, price) {
        this.soldItems.push({ name, price });
    }
    totalSold() {
        const totalSold = this.soldItems.reduce((accumulator, item) => accumulator + item.price, 0);
        return totalSold;
    }
}
const shop1 = new ChaShop("Tea Shop");
shop1.buy("Tea", 10);
shop1.buy("Cake", 230);
console.log(shop1);
console.log(shop1.totalSold());
//# sourceMappingURL=method.js.map