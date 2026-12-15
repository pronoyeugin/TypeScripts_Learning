"use strict";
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
//class object 
//user1 - name : Pronoy , age: 28
// user2 - name : John , age : 35
// let user1 = new User("Pronoy", 28);
// user1.display();
// let user2 = new User("John", 35);
// user2.display();
