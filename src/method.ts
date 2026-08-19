
/* 
name, email, marks
*/

class Student {
    name: string// = "Rafi"
    email: string// = "rafi@gmail.com"
    age: number //= 16
    marks: number// = 100

    // constructor  -->  special type of method
    constructor(name: string, email: string, age: number, marks: number) {
        this.name = name
        this.email = email
        this.age = age
        this.marks = marks
    }

    getInfo(): string {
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
    title: string
    soldItems: any = []

    constructor(title: string) {
        this.title = title
    }


    buy(name: string, price: number) {
        this.soldItems.push({ name, price })
    }

    totalSold() {
        const totalSold = this.soldItems.reduce((accumulator: number, item: { name: string, price: number }) => accumulator + item.price, 0);
        return totalSold;
    }


}

const shop1 = new ChaShop("Tea Shop");
shop1.buy("Tea", 10);
shop1.buy("Cake", 230);
console.log(shop1);
console.log(shop1.totalSold());

