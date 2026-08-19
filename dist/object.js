"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
};
const createStudent = (name, age, email, marks) => {
    const obj = { name, age, email, forgetPass() {
            // 100 line code
        } };
    return obj;
};
const rafi = createStudent("Rafi", 16, "rafi@gmail.com", 99);
const sadia = createStudent("Sadia", 15, "sadia@gmail.com", 98);
console.log(rafi, sadia);
//# sourceMappingURL=object.js.map