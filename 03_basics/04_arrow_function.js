const user ={
    username: "Swati",
    price: 999,
    welcomeMessage: function(){
        console.log(`${this.username}, welcome to website`)//this refers to the curretn context

    }
}

user.welcomeMessage()
user.username="Sam"
user.welcomeMessage()

