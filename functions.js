"use strict";
function message() {
    console.log("hello");
}
message();
function message1(name) {
    console.log(name);
}
message1("Feba");
function add(a, b) {
    return (a + b);
}
let result = add(10, 2);
console.log(result);
function throwerror(message) {
    throw new Error(message);
}
throwerror("this is an error message");
