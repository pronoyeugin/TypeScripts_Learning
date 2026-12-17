
interface UserFormatter {
    formatUser: () => string;
}

class User implements UserFormatter {
    constructor(private fullName:string, private age:number){}

    formatUser = () => {
        return `name: ${this.fullName}, age: ${this.age}`
    }
}

let user = new User ("Robin Hood", 35);
console.log(user.formatUser());