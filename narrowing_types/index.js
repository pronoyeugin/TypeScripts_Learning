"use strict";
//Narrowing 
const todos = ["todo1", "todo2"];
function printTodos(todos) {
    if (todos) {
        todos.map((todo) => console.log(todo));
    }
    else {
        console.log("no todos");
    }
}
printTodos(null);
//Types 
let firstName;
let lastName;
lastName = "123";
