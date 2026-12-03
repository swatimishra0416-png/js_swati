const myArr= [0, 1, 2, 3, 4, 5]//in js the array size is variable

// console.log(myArr[8]);//copy operations in java make shallow copies

// const myArr2=new Array(1, 2, 3,4 )

// myArr.push(6)//arrays size is modifieable
// myArr.pop()

// myArr.unshift(9)
//aads the value 9 at the index 0 an all other elemets are shifted to the right by one index


// myArr.shift()
// myArr.shift()//removes the index 0 element
// //unshift and shift are similar to left sift and right shift

// const newArr=myArr.join()//changes the type from array to string
// console.log(myArr)
// console.log(newArr)
//functions for arrays; INCLUDES(), indexof(), 


//splice, slice
console.log("A", myArr);

const myn1= myArr.slice(1, 3)
console.log(myn1)
console.log("B", myArr)

const myn2=myArr.splice(1, 3)//spiliec manioulates the original array
console.log("C", myArr);

console.log(myn2)