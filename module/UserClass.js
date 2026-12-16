export class User {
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
