// const user = {
//     name: 'Aayush',
//     email: 'aa@aa.ai',
//     city: 'Banglore'
// }
// const newUser = new Object(user)
// console.log(newUser instanceof user)
function User (name, email, city) {
    this.name = name;
    this.email = email;
    this.city = city
}
User.prototype.getUserCity = function() {
    return this.city;
}
const userOne = User('Aayush', 'aa@aa.ar', 'Bangalore');
const userTwo = User('Rishu', 'rishu@aa.ar', 'Gurugram');
// userOne.getUserCity = function () {
//     return this.city;
// }
// console.log(User.prototype)
// console.log(User.__proto__)
// console.log(userOne instanceof User)
// console.log(userOne.getUserCity())
// console.log(userTwo.getUserCity())
// console.log(userOne.__proto__)
console.log(userTwo);