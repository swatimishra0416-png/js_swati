// function sayName(){
//     console.log("S");
//     console.log("w");
//     console.log("a");
//     console.log("T");
//     console.log("i");
// }
// sayName()//adding () yo the function name runs it

// function add2(number1, number2)
// {
//     console.log(number1+number2)
// }
// function add2(number1, number2)
// {
//     let res=number1+number2
//     return res
// }
// const res=add2(3, 4)

// console.log("result: ", res);//result becomes undefined

function userloggedin(username="sam"){
    if(username===undefined){
        console.log("plesse enter a username");
        return
    }
    return `${username} just logged in`
}
console.log(userloggedin("swati"))
console.log(userloggedin())//undefined just logged in