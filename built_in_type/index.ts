// built in type : number, string, boolean, void, undefined, null

let id;
let userId: number;
let firstName: string;
let lastName: string;
let fullName: string;
let isActivated: boolean;


userId= 101;
firstName = "Pronoy";
lastName = "Khalko";
isActivated= true;
fullName = firstName.concat(lastName);



console.log(`Your Id : ${userId},  User name:${fullName}, Account:${isActivated}`);
console.log(fullName.split(""));
console.log(fullName.toLowerCase());
console.log(fullName.toUpperCase());


function display(): void {
    console.log("This is display")
}

display();
