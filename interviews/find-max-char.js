// find max character into the string/Array;

const findMaxChar = (str) => {
    let charMap = {};
    let max = 0; 
    let maxChar = ''
    for(char of str) {
        if(charMap[char]) {
            charMap[char]++;
        } else {
            charMap[char] = 1
        }
        if(charMap[char] > max) {
            max = charMap[char];
            maxChar = char
        }
    }
    return maxChar;
}
// const findSecondMaxChar = (str) => {
//   const charMap = {};
//   let max = 0;
//   let secondMax = 0;
//   let maxChar = '';
//   let secondMaxChar = '';

//   for (const char of str) {
//     charMap[char] = (charMap[char] || 0) + 1;
//     const count = charMap[char];

//     if (char === maxChar) {
//       // Same top character growing: just update max, don't shift to secondMax
//       max = count;
//     } else if (count > max) {
//       // A new character overtook maxChar: shift old max down
//       secondMax = max;
//       secondMaxChar = maxChar;
//       max = count;
//       maxChar = char;
//     } else if (count > secondMax && count < max) {
//       // Update secondMax if this character beats it
//       secondMax = count;
//       secondMaxChar = char;
//     }
//   }

//   return secondMaxChar || null;
// };
const getNthMaxNumber = (numbers, nth) => {
    if(!Array.isArray(numbers) || numbers.length === 0) return null;
    let prevMax = Infinity; 
    let nthMax = -Infinity;
    for(let i = 0; i < nth; i++) {
        nthMax = -Infinity
        for(num of numbers) {
            if(num > nthMax && num < prevMax) {
                nthMax = num;
            }
        }
        prevMax = nthMax;
    }
    return nthMax;
}
const findSecondMaxChar = (str) => {
    let charMap = {};
    for(char of str) {
        charMap[char] = (charMap[char] || 0) + 1;
    }
    console.log(charMap)
    const values = Object.values(charMap);
    const secondMax = getNthMaxNumber(values, 2);
    console.log(secondMax)
};
console.log(findSecondMaxChar('abbcccccccccddeee'))