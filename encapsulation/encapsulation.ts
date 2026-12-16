//public, private, protected, readonly

class User {
    // properies, methods, constractor
    public userName: string;
    public age: number;

    constructor(userName:string, age:number){
        this.userName = userName;
        this.age = age;
    }

    display(): void{
         console.log(`userName:${this.userName}, age:${this.age}`);
    };
}

class Student extends User{
    private studentId: number;

    constructor(userName:string, age:number, studentId:number){
       super(userName, age);
       this.studentId = studentId;
    }

    display(): void {
        console.log(`userName:${this.userName}, age:${this.age}, studentId:${this.studentId}`);
    }

    setStudentId(studentId:number): void{
        this.studentId = studentId;
    }

    getStudentId (): number{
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