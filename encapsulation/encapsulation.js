"use strict";
//public, private, protected, readonly
class User {
    // properies, methods, constractor
    userName;
    age;
    constructor(userName, age) {
        this.userName = userName;
        this.age = age;
    }
    display() {
        console.log(`userName:${this.userName}, age:${this.age}`);
    }
    ;
}
class Student extends User {
    studentId;
    constructor(userName, age, studentId) {
        super(userName, age);
        this.studentId = studentId;
    }
    display() {
        console.log(`userName:${this.userName}, age:${this.age}, studentId:${this.studentId}`);
    }
    setStudentId(studentId) {
        this.studentId = studentId;
    }
    getStudentId() {
        return this.studentId;
    }
}
let student1 = new Student("Alex", 22, 1025);
student1.setStudentId(502);
console.log(student1.getStudentId());
// student1.display();
let user1 = new User("robi", 23);
user1.userName = "rahim";
console.log(user1);
user1.display();
