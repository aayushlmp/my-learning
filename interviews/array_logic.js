const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const chunks = (numbers, size) => {
    if(size > numbers.length) console.error(`Size is out of bound or greather than numbers length`);
    const result = [];
    for(let i = 0; i < numbers.length; i+=size) {
        const start = i;
        const end = size + i;
        const arr = []
        for(let j = start; j < end; j++) {
            arr.push(numbers[j])
        }
        result.push(arr)
    }
    return result
}
console.log(chunks(numbers, 3));
//============================================================    