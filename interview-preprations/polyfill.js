// Polyfill for map
if (!Array.prototype.myMap) {
  Array.prototype.myMap = function (callback) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      // 'this' refers to the array calling the method
      result.push(callback(this[i], i, this)); 
    }
    return result;
  };
}
// Polyfill for filter
if (!Array.prototype.myFilter) {
    Array.prototype.myFilter = function (callback) {
        const result = [];
        for (let i = 0; i < this.length; i++) {
            if (callback(this[i], i, this)) {
                result.push(this[i]);
            }
        }
        return result;
    }
}
const numbers = [1, 2, 3, 4, 5, 6];

console.log(numbers.myMap(x => x * 2))