// let user: object[];
// user = [{name:"Pronoy"}, {name:"Eugin"}, {name:"Khalko"}]


// let user1:{userName: string, userId:number};
// user1 ={userName: "Pronoy", userId:101};
// console.log(user1);



let users: object[];
users = [];

let user1:{userName: string, userId:number};
user1 = {userName: "Pronoy Eugin", userId: 1};
users.push(user1);

let user2:{userName: string, userId:number};
user2 = {userName: "Apple", userId: 2};
users.push(user2);

// console.log(users);

for(const key in users) {
    console.log(users[key]["userName"]);
}