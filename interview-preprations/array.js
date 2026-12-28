const numbers = [1, 2, 3, 4, 5, 6];
const names = new Array('Aayush', 'Rishu', 'Ravi', 'Anaya');
// print names
// for(name of names) {
//     console.log(name);
// }
const doubles = numbers.map(n => n * n);
const filteredNumbers = numbers.filter(n => n > 4)
// console.log(typeof names);
// console.log(names.length);
// console.log(doubles)
// console.log(filteredNumbers)
//const nums = numbers.slice(1, 2)
// console.log(nums)
//1: remove duplicates
const newNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 2, 4, 5, 2, 3, 1, 6, 4, 8, 19];
const uniqueNumbers = [...new Set(newNumbers)]
//console.log(uniqueNumbers);
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice' } // Duplicate ID
];
const seen = new Set();
const uniqueNuames = users.filter((user) => {
    if(seen.has(user.id)) {
        return false
    } else {
        seen.add(user.id);
        return true;
    }
})

function User (name, email) {
    this.name = name
    this.email = email;
};
User.getName = function() {
    return this.name
}
const stuent = new User("aaa", 'a@cd.d');
const employee = new User("aaa", 'a@cd.d');
console.log(stuent);

let use