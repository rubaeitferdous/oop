
/* 
name, email, marks
*/

class Student {
    name: string// = "Rafi"
    email: string// = "rafi@gmail.com"
    age: number //= 16
    marks: number// = 100

   // constructor  -->  special type of method
   constructor(name:string, email: string, age: number, marks: number){
        this.name = name
        this.email = email
        this.age = age 
        this.marks = marks
   }
}

// instantiate

const rafi = new Student("Rafi", "rafi@gmail.com", 16, 100)
const sadia = new Student("Sadia", "sadia@gmail.com", 15, 99)

console.log(rafi, sadia);

