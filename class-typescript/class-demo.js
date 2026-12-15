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
//class object 
//user1 - name : Pronoy , age: 28
// user2 - name : Eugin , age : 25
let user1 = new User("Pronoy", 28);
user1.display();
let user2 = new User("John", 35);
user2.display();
