// create a polyfil for map, filter, reduce
//[].map(callback(), i, arr) // []
Array.prototype.myMap = function(cb) {
    const result = [];
    for (let index = 0; index < this.length; index++) {
        result.push(cb(this[index], index, this))  
    }
    return result;
}
console.log([2, 4, 6, 8].myMap(n => n * 2))
//[].filter(callback(), i, arr) // []
Array.prototype.myFilter = function (cb) {
    const result  = [];
    for (let index = 0; index < this.length; index++) {
        const element = this[index];
        if(cb(element, index, this)){
            result.push(element) 
        }
    }
    return result;
}
console.log([2, 4, 6, 8].myFilter(n => n > 2))
//[].reduce(accumulator, currentValue, index, array) // []
Array.prototype.myReduce = function(cb, intialValue) {
    let accumulator = intialValue;
    for (let index = 0; index < this.length; index++) {
        const element = this[index];
        accumulator = accumulator ? cb(accumulator, element, index, this) : element
    }
    return accumulator;
}
console.log([2, 4, 6, 8].myReduce((a, b) => (a + b), 0))