// const user ={
//     username: "Swati",
//     price: 999,
//     welcomeMessage: function(){
//         console.log(`${this.username}, welcome to website`)//this keyword refers to the curretn context
//         console.log(this);
        
//     }
// }

// user.welcomeMessage()
// user.username="Sam"//the value is not hardcoded and the context is changed so we were able to change
// user.welcomeMessage()

//console.log(this);
//window is a global object

// function chai(){
//     console.log(this.username);//gives undefined as this can only be used inside objects and not functions

    
// }
// chai()

// const chai=function (){
//     let username="swati"
//     console.log(this.username);
// }
// const chai= ()=>{
//     let username="swati"
//     console.log(this);
// }
// chai()

/**********************PURE ARROW FUNCTIONS *******************/
// const addTWo=(num1,  num2)=>{//explicit return
//     return num1+num2
// }


//const addTWo=(num1,  num2)=> num1+num2//implicit return:without using parenthesis
//const addTWo=(num1,  num2)=> (num1+num2)//implicit return:without using parenthesis
//if curly braces used we will have to use rerurn if only parenthesis used then we need not to use return keyword






//const addTWo=(num1,  num2)=> {username:"swati"}//gives undefined as object acnt be returned



const addTWo=(num1,  num2)=> ({username:"swati"})//works
console.log(addTWo(3, 4));



// const myArray=[2, 5, 3, 7, 8]

// myArray.forEach()

