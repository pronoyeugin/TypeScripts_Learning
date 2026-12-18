//Generics traditional function

//function printUserInfo(userId: string | number | boolean | object)
function printUserInfo <X, Y>(userId: X, userAge: Y ){
    console.log(`ID : ${userId}, Age:${userAge}`);
}

printUserInfo("101", 35);
// printUserInfo(101);
// printUserInfo(true);
// printUserInfo({id: 101});




// Arrow Function 
const printUser  = <X, Y>(userId: X, userAge: Y ) => {
    console.log(`ID : ${userId}, Age:${userAge}`);
}

printUser("101", 35);