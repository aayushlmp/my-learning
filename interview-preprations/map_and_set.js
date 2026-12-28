const country = new Map();
country.set('IN', 'India');
country.set('USA', 'United State Of America');
country.set('CA', 'Canada');
country.set('ZE', 'Germany')
country.set('CA', 'Canada');
country.set('ZE', 'Germany1')

console.log(country.size)
// if(country.has('USA')) {
//     console.log('USA')
// } else{
//     console.log('India')
// }
for(const [code, value] of country) {
    console.log(`${code} is:- ${value}`)
}
country.delete('IN');
console.log(country)
const uniqueNumbers = new Set([1, 2, 3, 2, 3, 4, 5]);
const user = {name: 'Aayush', email: 'a@a.a'};
const newUser = new Set();
newUser.add(user);
 console.log(newUser)
for(const user of newUser) {
    console.log(user.name)
}