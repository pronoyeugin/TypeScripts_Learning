"use strict";
// function signature
let userInfo1;
let userInfo2;
let userInfo3;
userInfo1 = () => {
    console.log("Pronoy Eugin Khalko");
};
userInfo2 = (name) => {
    console.log(`${name} Bangladesh`);
};
userInfo3 = (age, name) => {
    return `Bangladesh ${age} ${name}`;
};
userInfo1();
userInfo2("Victory Day");
console.log(userInfo3("Victory Day", 55));
