const characters = "aaabcadesabdsewqtdswibfcsazeds";
// write a function to get first MAX char count with char // output: {count: 1, char: 'b'}

const getMaxCharCount = (str, nth) => {
    let result = {};
    let max = 0;
    let maxChar = ''
    for(char of str) {
        if(!result[char]) {
            result[char] = result[char] || 1
        } else {
            result[char] = result[char] + 1
        }
        if(result[char] > max) {
            max = result[char];
            maxChar = char
        }
    }
    return {max, maxChar};
}
const getNthMaxCharCount = (str, nth) => {
    const freq = [...str].reduce((acc, char) => {
        acc[char] = !acc[char] ? 1 : acc[char] + 1
        return acc;
    }, {});
    let max = -Infinity;
    let prevMax = Infinity;
    let maxChar = '';
    for(let i = 0; i < nth; i++) {
        max = 0;
        for(const char in freq) {
            if(freq[char] > max && freq[char] < prevMax) {
                max = freq[char];
                maxChar = char;
            }
        }
        prevMax = max;
    }
    return {max, maxChar}
}
console.log(getMaxCharCount(characters))
console.log(getNthMaxCharCount(characters, 3))