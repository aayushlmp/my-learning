/** Flat and aaray in JS */
const nestedA = [1, [2, [3, [4, [5]]]]];
const flatten = (arr) => {
    if(!Array.isArray(arr)) {
        return [];
    }
    return arr.reduce((acc, current, index) => {
        if(Array.isArray(current)) {
            return acc.concat(flatten(current))
        }
        return acc.concat(current);
    }, [])
}
console.log(flatten(nestedA))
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

// find occurance
const frequencyArr = ['a', 'b', 'a', 'c', 'b', 'a'];

const frequency = arr.reduce((acc, item) => {
  acc[item] = (acc[item] || 0) + 1;
  return acc;
}, {});
let frequencyCounter = {}
for(freq of frequencyArr) {
    frequencyCounter[freq] = (frequencyCounter[freq] || 0) + 1
    if(frequencyCounter[freq]) {
        frequencyCounter[freq] = frequencyCounter[freq] + 1;
    } else {
        frequencyCounter[freq] = 1
    }
}

console.log(frequencyCounter);