// let user: object[];
// user = [{name:"Pronoy"}, {name:"Eugin"}, {name:"Khalko"}]


// let user1:{userName: string, userId:number};
// user1 ={userName: "Pronoy", userId:101};
// console.log(user1);




type User = {userName: string, userId:number};

let users:User[];
users = [];


let user1:User;
user1 = {userName: "Lemon", userId: 1};
users.push(user1);

let user2:User;
user2 = {userName: "Apple", userId: 2};
users.push(user2);


let user3:User;
user3 = {userName: "Mango", userId: 3};
users.push(user3);


// console.log(users);

type RequestType = "GET" | "POST";
let getRequest : RequestType;
getRequest = "GET"


function RequestHandler (requestType:RequestType) {
    console.log(requestType);
}
RequestHandler("GET")
