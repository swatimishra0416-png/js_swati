//Temporal is a date and time global object api
// let mydate=new Date()//date object instance is created

// console.log(mydate.toString())//date is considered as an object
// console.log(mydate.toDateString());
 
// let mycreateddate=new Date(2023, 0, 23, 5, 3)//in java script the months start from 0 ie 0 is january and time
// let mydate1=new Date("01-14-2023")
// console.log(mydate1.toLocaleString());

// let myTimeStamp=Date.now()
// // console.log(myTimeStamp)//time total in ms since jan 01 1970

// // console.log(mydate1.getTime());

// console.log(Math.floor(Date.now()/1000))//to get seconds because date.now gives ms

let newdate=new Date()
console.log(newdate.getDay());
console.log(newdate.getMonth()+1);//because we know that months in js start from 0


