// strings can be given by both "" and ''
const name="swati"


const gamename=new String('swati')
// //this is the new way of declaring strings using constructors  these is the 

const repoCount=20

// // console.log(name+ repoCount);
// console.log(`hello my name is ${name} and my repo count is ${repoCount}`)
// //this is string interpolation and is readable here we make placehokder and we just inject the values

// console.log(typeof name)//gives string
// console.log(typeof gamename)//gives object

// //master string methods is a good way

// console.log(gamename[0])
// console.log(gamename.__proto__)//prototype is an base object that other objcets can inherit and contains some functions like istrsing() etc
console.log(gamename.length);
console.log(gamename.toUpperCase)
//.charAt find the value at a particular index
//.indexOf gives the index of a particular value

const newString = gamename.substring(0, 4)//4 is length ie 0,1,2,3 negative values index are ignored
console.log(newString);

const anotherstring =gamename.slice(-8, 2) //start frpm back
console.log(anotherstring)
