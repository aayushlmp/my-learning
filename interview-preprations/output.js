// function printName() {
//     const name = "John";
//     console.log(name);
// }
// printName();
// console.log(name)
// console.log(typeof null);
let score = null;
console.log(score);
const valueInNumber = Number(score);
console.log(valueInNumber);
console.log(typeof valueInNumber);
const greeting = (greeting) => {
    return (name) => {
        console.log(`${greeting} ${name}`)
    }
}
const sayHello = greeting('Hello');
console.log(sayHello('Aayush'))
//================================================================================
const getFirstNonRepeatingChar = (str) => {
    const charCount = new Map();

    // Step 1: Build the frequency map
    for (const char of str) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }
    console.log(charCount)
    // Step 2: Find the first key with a count of 1
    for (const [char, count] of charCount) {
        if (count === 1) {
            return char;
        }
    }

    return null; 
}
console.log(getFirstNonRepeatingChar('aayyuuassah'))
// ===+++===++++++++++++++++++++++++++++++++++++++++++++++++++
const user = {
    name: 'Aayush',
    city:'Gurugram',
    welcomeMessage: () => {
        const printMessage = () => {
            console.log(this)
        }
        console.log(this)
        printMessage();
    }
};
console.log(user.welcomeMessage())
// If an interviewer asks:

// "Why does this not refer to the object inside an arrow function?"

// A strong senior-level answer would be:

// Arrow functions don't have their own this. They use lexical this, meaning they capture this from the surrounding scope 
// where the arrow function was created. Unlike a regular function, this is not determined by the call-site. 
// Therefore, when an arrow function is used as an object method, calling it through object.method() 
// does not make this point to the object.
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
const countryObj = {
    IN: 'India',
    USA: 'United State Of America'
}
console.log(countryObj)
for(const code in countryObj) {
    console.log(countryObj[code])
}
for(const index in [2, 4, 7, 5, 8, 3]) {
    console.log(index)
}
const duplicateNumbers = [1,2, 3, 4, 2, 3, 5, 6, 7, 5, 8, 6, 9, 10, 17, 16];
const uniqueNumbers = duplicateNumbers.filter((num, index, arr) => {
    console.log(num, index);
    
    return arr.indexOf(num) === index
});
console.log(uniqueNumbers)
if(" ") {
    console.log('Aayush')
}
console.log([] === ![])
function moveZeros(arr) {
    //[0, 1, 0, 3, 12]
  let index = 0;
  for (const num of arr) {
    if (num !== 0) {
        arr[index++] = num;
    }
  }
  console.log(index)
  while (index < arr.length) {
    arr[index++] = 0;
  }

  return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));

//find occurance
const frequencyArr = ['a', 'b', 'a', 'c', 'b', 'a'];

// const frequency = arr.reduce((acc, item) => {
//   acc[item] = (acc[item] || 0) + 1;
//   return acc;
// }, {});
let frequencyCounter = {}
for(freq of frequencyArr) {
    frequencyCounter[freq] = (frequencyCounter[freq] || 0) + 1
    // if(frequencyCounter[freq]) {
    //     frequencyCounter[freq] = frequencyCounter[freq] + 1;
    // } else {
    //     frequencyCounter[freq] = 1
    // }
}

console.log(frequencyCounter);