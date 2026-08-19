
//parent class/super class

class User {
    private _name: string
    private _age: number
    protected _email: string

    constructor(name: string, age: number, email: string) {
        this._name = name
        this._age = age
        this._email = email

    }

    get age() {
        return this._age
    }

    set age(value: number) {
        if (value < 0 || value > 100) {
            throw new Error("Age is not valid");

        }
        this._age = value
    }

}
//child class
class Student extends User {
    // private _name: string
    // private _age: number
    // private _email: string
    private _fee: number

    constructor(name: string, age: number, email: string, fee: number) {

        super(name, age, email);

    //     this._name = name
    //     this._age = age
    //     this._email = email
        this._fee = fee

    }
}

const student = new Student ( "himel", 21, "rubaeitferdous@gmail.com", 50)
const user = new User("abul", 22, "abul@gmail.com");
// user.age = 30;
// user._age = 33
// console.log(user.age);
console.log(student)