abstract class User {

    // properies, methods, constractor
    userName: string;
    age: number;

    constructor(userName:string, age:number){
        this.userName = userName;
        this.age = age;
    }

    abstract display(): void;
}

class Student extends User{
    studentId: number;

    constructor(userName:string, age:number, studentId:number){
       super(userName, age);
       this.studentId = studentId;
    }

    display(): void {
        console.log(`userName:${this.userName}, age:${this.age}, studentId:${this.studentId}`);
    }
}

let student1 = new Student("Alex", 22, 1025);
student1.display();


