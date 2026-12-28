
// find missing numbers
const findMissingNumber = (numbers) => {
    const expectedSum = ((numbers.length * numbers.length) + 1) / 2;
    const sum = numbers.reduce((a, b) => a + b, 0);
    return sum - expectedSum;
};
const findMissingNumbers = (numbers) => {
    const uniquesNumbers = numbers.filter((item, index, arr) => arr.indexOf(item) === index);
    const missing = [];
    //const uniquesNumbers = [...new Set(numbers)];
    for(let i = 0; i< uniquesNumbers.length; i++) {
        const current = uniquesNumbers[i];
        const next = uniquesNumbers[i + 1];
        for(j = current + 1; j < next; j++) {
            missing.push(j)
        }
    }
    return missing;
};
console.log(findMissingNumber([1, 2, 3, 5, 6]))
console.log(findMissingNumbers([1, 3, 5, 6, 8, 10, 10, 3, 11, 12, 16])); // [2, 4, 7, 9, 13, 14, 15] 
