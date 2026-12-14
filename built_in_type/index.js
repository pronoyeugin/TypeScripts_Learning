"use strict";
// built in type : number, string, boolean, void, undefined, null
let id;
let userId;
let firstName;
let lastName;
let fullName;
let isActivated;
userId = 101;
firstName = "Pronoy";
lastName = "Khalko";
isActivated = true;
fullName = firstName.concat(lastName);
console.log(`Your Id : ${userId},  User name:${fullName}, Account:${isActivated}`);
console.log(fullName.split(""));
console.log(fullName.toLowerCase());
console.log(fullName.toUpperCase());
function display() {
    console.log("This is display");
}
display();
