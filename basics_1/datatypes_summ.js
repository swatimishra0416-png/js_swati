/*based on how data is being stored in the memory and how its is being accessed in the code , 
the datatypes are divided into 2 primitive and non-premitive*/



//primitive(7 types) always are call by value ie copy is being passed
//1.string, number, boolean, null, undefined, symbol, BigInt


// //non-primitive or reference
// //array, objects, functions

// //javascript is dynamically typed language because of auto assign of data types

//  const id=Symbol('123')
// const anotherid=Symbol('123')
// symbols uniquely treat all the data
// // console.log(id==anotherid) gives false

// const bigno=378657365278362756n    makes it bigint
// console.log(typeof (bigno));
// // using n after a number converts it into bigint datatype


// const heros=["shaktiman", "veer", "mr.india"];//arrays


// let myobj = {
//     name:"swati",
//     age: 22,

// };//objects or you can also define objects without using and storing into let ie variable
// //functions can be stored into a variable or be treated as such
// const myfunc=function(){
//     console.log("hello world")
// }

// //type of non primitive data types are aways refered as objects and
// //specificllay the functions are referred to as object function 

// console.log(typeof(heros))


//===================================================================================================
// primitive data types use stack memory and when stack is used the values are copied
// reference memeory are used by non primitive heap uses address

let myytname="dingding"

let anothername=myytname
anothername="SWati"
console.log(myytname)
console.log(anothername)

let userOne={
    email: "user@gmail.com",
    upi: "user@ybl"
}

let userTwo=userOne

userOne.email="swati"


console.log(userTwo.email)
console.log(userOne.email);
