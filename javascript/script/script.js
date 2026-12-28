let a  = 10;
function demo() {
    console.log(name);
    let name = 20;
}
const arr = [1, 2, 3, 4, 5, 6];
const result = arr.filter(n => n % 2 === 0).map(n => n * 2);
console.log(result)

Array.prototype.myMap = function (cb) {
    const result = [];
    for (let index = 0; index < this.length; index++) {
        const element = this[index];
        result.push(cb(element, index, this))        
    }
    return result;
}
Array.prototype.myFilter = function (cb) {
    const result = [];
    for (let index = 0; index < this.length; index++) {
        const element = this[index];
        if(cb(this[index], index, this)) {
            result.push(element);
        }
    }
    return result;
}
// .reduce((acc, curr) => {}, initialvalue)
Array.prototype.myReduce = function(cb, initialvalue) {
    let accumulator = initialvalue;
    for (let index = 0; index < this.length; index++) {
        const element = this[index];
        accumulator = accumulator ? cb(accumulator, element, index, this) : element
        
    }
    return accumulator;
}

const add = () => {
    this.a = 8;
    const b = 8;
    sum: () => {
        console.log(this.a)
        return this.a + this.b
    }
    return sum()
}
const find = (numIndex) => {
    let result = []
    for (let index = 0; index < 1000000; index++) {
        result[index] = index * index;
    }
    return () => {
        return result[numIndex]
    }
}
// create a polyfil, function to call once

function once(fn, context) {
    let ran;
    if(fn) {
        ran = fn.apply(context || this, arguments);
        fn = null
    }
    return ran;
}
//const hello = once(() => console.log("Hello"));
//hello();
// hello();
// hello();
// hello();
// hello();
/// momiize
const memoize = (fn) => {
    const cache = new Map();
    return (...args) => {
        const key = JSON.stringify(args);
        if(!cache.has(key)){
            const result = fn(...args);
            cache.set(key, result)
            return result;
        }
        return cache.get(key);
    }
};
const sum = (a, b) => {
    return a + b;
}
//Infinite currying
// add(4)(5)(6)(2)()
const addCurried = (a) => {
    return (b) => {
        if(b) return addCurried(a + b);

        return a;
    }
}
console.log("addCurried", addCurried(2)(4)(6)(3)(10)(1)())
//
var length = 6;
function callback() {
    console.log("callback", this.length)
}
const obj = {
    length: 20
}
const newObj = {
    length: 10,
    method(fn) {
        fn.call(this );
    }
}
console.log(newObj.method(callback))
function tdzBlock () {
    console.log("this is tdz");
    // console.log(lastName)
    // console.log(firstName);
    let firstName = 'Aayush';
    var lastName = "Srivastava"
}
tdzBlock()
const memoizeSum = memoize(sum);
console.log(memoizeSum(5, 4))
console.log(memoizeSum(5, 4))
console.time("50")
console.log(find(50)());
console.timeEnd("50")
console.log(add())
console.log(arr.myMap((n) => n * 2))
console.log(arr.myFilter((n) => n > 2))
console.log(arr.myReduce((a, b) => a + b))
const newToSum = (numbers, target) => {
    const seen = new Map();
    for(let i = 0; i < numbers.length; i++) {
        const complement = target - numbers[i];
        if(seen.has(complement)) {
            return [seen.get(complement), i]
        }
        seen.set(numbers[i], i)
    }
    return []
}
console.log(newToSum([2, 7, 10, 4, 3, 11, 15], 7)); // complexity O(n)
const removeDuplicates = (numbers) => {
  let index = 0;
  const seen = { [numbers[0]]: true };
  for (let i = 1; i < numbers.length; i++) {
    if (!seen[numbers[i]]) {
      seen[numbers[i]] = true;
      index++;
      numbers[index] = numbers[i];
    }
  }
  numbers.length = index + 1;
  return numbers;
}
console.log(removeDuplicates([0, 0, 1, 2, 4, 1, 5, 2, 4, 3, 7, 8, 4, 5, 9, 10, 11, 4, 1, 6, 7]));
var arrayChange = function(nums, operations) {
    const n = nums.length;
    const pos = new Map();
    for (let i = 0; i < n; i++) {
        pos.set(nums[i], i);
    }
    for( const [x, y] of operations) {
        const index = pos.get(x);
        nums[index] = y;
        console.log({x, y, pos})
        pos.delete(x);
        pos.set(y, index);
    }
    return nums
};
console.log(arrayChange([1,2,4,6], [[1,3],[4,7],[6,1]]))
console.log(arrayChange([1,2], [[1,3],[2,1],[3,2]]))