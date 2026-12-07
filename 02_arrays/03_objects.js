//objects can be declared in 2 ways like literals and constructor
//while making using constrctors it is being called as singleton
//while making using literals it does not make singleton


//Object.create is the way through constrctor method that makes a constructor



//objects can also put another object or functuion inside them treating them as values of key value pair

const mySym=Symbol("key1")


const JsUser = {
    name: "Swati",//folows a ley value pair
    "full name":"Swati Mishra",//this cant be acessed using dot
    [mySym]:"mykey1",//defining a symbol as a key
    age: 23,
    location: "banka",
    email:"swati78@gmail.com",
    isLoggedIn: false,
    lastLoginDays:["Monday", "Saturday"]
}
//to access console.log(JsUser.email) in dot we dont need to treat email as string but in the method below we need to
// console.log(JsUser["email"])
// console.log(JsUser["full name"])//square notation
// console.log(typeof(JsUser[mySym]));//gives output as string and not symbol


JsUser.email="swati23"//changing values

// Object.freeze(JsUser)//frezes the value ie making it unchangable any further
JsUser.email="swati223"
// console.log(JsUser["email"])
// console.log(JsUser)

//in java script the functions can be used as variables as well

JsUser.greeting=function(){
    console.log(`Helo js useer,${this.name}`)//string interpolation
}

console.log(JsUser.greeting)//function is not executed and only returns the declartin
console.log(JsUser.greeting())