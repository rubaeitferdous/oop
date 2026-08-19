const studentName = "Rafi";
const studentAge = 16;
const studentEmail = "rafi@gmail.com";


const studentName2 = "Sadia";
const studentAge2 = 15;
const studentEmail2 = "sadia@gmail.com";

const Rafi = {
    name: "Rafi",
    age: 16,
    email: "rafi@gmail.com"
}

const createStudent = (name: string, age: number, email: string, marks: number) => {
    const obj = { name, age, email, forgetPass(){
        // 100 line code
    } }
    return obj
}

const rafi = createStudent("Rafi", 16, "rafi@gmail.com", 99);
const sadia = createStudent("Sadia", 15, "sadia@gmail.com", 98);
console.log(rafi, sadia);

