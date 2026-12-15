class User{

    // properies, methods, constractor
    userName: string;
    age: number;

    constructor(userName:string, age:number){
        this.userName = userName;
        this.age = age;
    }

    display(): void {
        console.log(`userName:${this.userName}, age:${this.age}`)
    }
}

//class object 
//user1 - name : Pronoy , age: 28
// user2 - name : Eugin , age : 25

let user1 = new User("Pronoy", 28);
user1.display();


let user2 = new User("John", 35);
user2.display();