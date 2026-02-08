function originalFunction(){
function newFunction () {
return "This is a new function."
return newFunction;
}
let myFunction = originalFunction();
let message = myFunction();
alert (message);
}