"use strict";
// let user: object[];
// user = [{name:"Pronoy"}, {name:"Eugin"}, {name:"Khalko"}]
let users;
users = [];
let user1;
user1 = { userName: "Lemon", userId: 1 };
users.push(user1);
let user2;
user2 = { userName: "Apple", userId: 2 };
users.push(user2);
let user3;
user3 = { userName: "Mango", userId: 3 };
users.push(user3);
let getRequest;
getRequest = "GET";
function RequestHandler(requestType) {
    console.log(requestType);
}
RequestHandler("GET");
