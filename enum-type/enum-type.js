"use strict";
// enum type - store constants; duplicate  value is not allowed here
// enum types: numeric, string, hetergenous
// numeric enum
var RequestType;
(function (RequestType) {
    RequestType[RequestType["ReadData"] = 1] = "ReadData";
    RequestType[RequestType["SaveData"] = 2] = "SaveData";
    RequestType[RequestType["DeleteData"] = 3] = "DeleteData";
})(RequestType || (RequestType = {}));
console.log(RequestType);
console.log(RequestType.ReadData);
console.log(RequestType["SaveData"]);
//string enum
var RequestType2;
(function (RequestType2) {
    RequestType2["readData"] = "READ_DATA";
    RequestType2["deleteData"] = "DELETE_DATA";
})(RequestType2 || (RequestType2 = {}));
console.log(RequestType2.deleteData);
console.log(RequestType2["readData"]);
// hetergenous enum type
var RequestType3;
(function (RequestType3) {
    RequestType3["readData"] = "READ_DATA";
    RequestType3["deleteData"] = "DELETE_DATA";
    RequestType3[RequestType3["id"] = 101] = "id";
})(RequestType3 || (RequestType3 = {}));
console.log(RequestType3);
