"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    _name;
    constructor(name) {
        this._name = name;
    }
    makeSound() {
        console.log("Animal can make sound");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("mew");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Hoof");
    }
}
// const cat = new Cat("Billu")
// console.log(cat)
// cat.makeSound()
// const dog = new Dog ("Doggy")
// console.log(dog)
// dog.makeSound()
// Example 2
class Shape {
    area() {
        return 0;
    }
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return 3.1426 * this.radius * this.radius;
    }
}
const circle = new Circle(3);
// console.log(circle.area())
class Rectangle extends Shape {
    height;
    width;
    constructor(height, width) {
        super();
        this.height = height;
        this.width = width;
    }
    area() {
        return this.height * this.width;
    }
}
const rectangle = new Rectangle(4, 5);
// console.log(rectangle.area())
// Math.floor()
// Math.ceil()
// Math.random()
const date = new Date();
console.log(date);
//# sourceMappingURL=polymorphism.js.map