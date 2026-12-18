//Narrowing 
const todos = ["todo1", "todo2"];
function printTodos (todos: string[] | null ) {
    if(todos){
       todos.map((todo) => console.log(todo));
    }
    else {
        console.log("no todos");
    }
}
printTodos(null);




//Types 
let firstName: string;
let lastName: typeof firstName;

lastName = "123";


