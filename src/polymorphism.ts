
class Animal {
    private _name: string

    constructor(name: string) {
        this._name = name
    }

    makeSound(): void {
        console.log("Animal can make sound")
    }
}

class Cat extends Animal {

    makeSound(): void {
        console.log("mew")
    }


}

class Dog extends Animal {

    makeSound(): void {
        console.log("Hoof")
    }


}

// const cat = new Cat("Billu")
// console.log(cat)
// cat.makeSound()

// const dog = new Dog ("Doggy")
// console.log(dog)
// dog.makeSound()


// Example 2

abstract class Shape {

    area(): number {
        return 0
    }

    describe() {
        console.log("This is a shape")
    }

}


class Circle extends Shape {
    radius: number

    constructor(radius: number) {
        super()
        this.radius = radius
    }

    area(): number {
        return 3.1426 * this.radius * this.radius
    }
}

const circle = new Circle(3)
// console.log(circle.area())

class Rectangle extends Shape {
    height: number
    width: number
    constructor(height: number, width: number) {
        super()
        this.height = height
        this.width = width
    }
    area(): number {
        return this.height * this.width
    }

}

const rectangle = new Rectangle(4, 5)
// console.log(rectangle.area())



// Math.floor()
// Math.ceil()
// Math.random()


// const date = new Date()
// console.log(date)

