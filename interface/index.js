"use strict";
let users = [];
let user1 = {
    id: 1,
    name: "Pronoy Eugin",
    age: 28
};
let user2 = {
    id: 2,
    name: "John Doe",
    age: 40
};
users.push(user1);
users.push(user2);

const printUserInfo = (user) => {
    console.log(`userid = ${user.id}, name = ${user.name}, age = ${user.age}`);
};
users.forEach(user => printUserInfo(user));
