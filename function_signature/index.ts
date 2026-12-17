// function signature

let userInfo1: () => void;
let userInfo2: (name:string) => void;
let userInfo3: (age: number, name: string) => string;


userInfo1 = () => {
    console.log("Pronoy Eugin Khalko")
};
userInfo2 = (name:string) => {
    console.log(`${name} Bangladesh`)
};
userInfo3 = (age: number, name: string) => {
    return `Bangladesh ${age} ${name}`;
};


userInfo1();
userInfo2("Victory Day");
console.log(userInfo3("Victory Day", 55));