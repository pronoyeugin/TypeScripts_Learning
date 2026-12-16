"use strict";
class User {
    // properies, methods, constractor
    userName;
    age;
    constructor(userName, age) {
        this.userName = userName;
        this.age = age;
    }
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
}
let student1 = new Student("Alex", 22, 1025);
student1.display();
