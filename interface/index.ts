//Interface
interface User{
    id: number;
    name: string;
    age: number;
}

let users: User[] = [];

let user1: User = {
        id : 1,
        name: "Pronoy Eugin",
        age: 28
};

let user2: User = {
        id : 2,
        name: "John Doe",
        age: 40
};

users.push(user1);
users.push(user2);

const printUserInfo = (user:User) => {
    console.log(`userid = ${user.id}, name = ${user.name}, age = ${user.age}`)
}

users.forEach(user => printUserInfo(user));
