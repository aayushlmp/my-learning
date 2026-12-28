const str = 'Aayush';
//console.log([...str].reverse())
const reverse = (str) => {
    const result = [];
    for(let i = str.length - 1; i >= 0 ; i--) {
        result.push(str[i])
    }
    return result
}
console.log(reverse(str));

//"aaabbc" → "a3b2c1"

const compress = (str) => {
    let count = 1;
    let result = '';
    for(let i = 0; i < str.length; i++) {
        if(str[i] === str[ i + 1]) {
            count++;
        } else {
            result += `${str[i]}${count}`;
            count = 1
        }
    }
    return result
}
console.log(compress('aaabbc'))