// //const tinderUser = new Object()singleton object declaration
// const tinderUser={}//non singleton


// tinderUser.id="123abs"
// tinderUser.name="Sammy"
// tinderUser.isLoggedIn=false
// //console.log(tinderUser)

// const regUser={
//     email:"some@gmail.com",
//     fullname:{
//         userfullname:{
//             firstname:"swati",
//             lastname: "mishra"
//         }
//     }
// }

// console.log(regUser.fullname?.userfullname.firstname)//accessin nested objects
// //optional chaning gives protrection using ? like if it exixts then acess



// const obj1={
//     1:"a",
//     2:"b"
// }
// const obj2={
//     3:"c",
//     4:"d"
// }

// //const obj3={obj1, obj2}//makes object inside objects and does not concatnates

// // const obj3= Object.assign(obj1, obj2)
// //obj1 is target, obj2 is source and the values of source is copied to target

// // console.log(obj3);

// //syntax 2 for concatenation
// //const obj3=Object.assign({}, obj1, obj2)//{} is the optional parameter

// // 

// //when values come from database usually it comes as array
// const user=[{
//     1:"user1",
//     2:"email"
// },
// {
//     1:"user1",
//     2:"email"
// },
// {
//     1:"user1",
//     2:"email"
// }]

// //console.log(user[1].2)//like this

// console.log(tinderUser)
// console.log(Object.keys(tinderUser));//the keys are stored in array
// console.log(Object.values(tinderUser));

// console.log(Object.entries(tinderUser));//all the enteries of an object are made as arrays
// console.log(tinderUser.hasOwnProperty('isLoggedIn'));//cheecks if object has a property

const course={
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "Swati"
}

const {courseInstructor: instructor}=course//destructuring an object{}
console.log(instructor)



