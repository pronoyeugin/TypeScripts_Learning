// enum type - store constants; duplicate  value is not allowed here
// enum types: numeric, string, hetergenous


// numeric enum
enum RequestType {
    ReadData = 1,
    SaveData,
    DeleteData,
}
console.log(RequestType);
console.log(RequestType.ReadData);
console.log(RequestType["SaveData"]);

//string enum
enum RequestType2 {
    readData= "READ_DATA",
     deleteData= "DELETE_DATA",
}

console.log(RequestType2.deleteData);
console.log(RequestType2["readData"]);

// hetergenous enum type
enum RequestType3 {
    readData= "READ_DATA",
    deleteData= "DELETE_DATA",
    id = 101,
}

console.log(RequestType3);
