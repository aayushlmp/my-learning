const memoize = (fn) => {
    const cache = new Map();
    return (...args) => {
        const key = JSON.stringify(args);
        if(cache.has(key)) {
            console.log("Result from cache: ", cache.get(key));
            return cache.get(key);
        }
        const result = fn(...args);
        cache.set(key, result);
        console.log("Actual Result: ", result);
        return result;
    }
}
const add = (a, b) => a + b;
const memoizeFunc = memoize(add);
console.log(memoizeFunc(3, 4))
setTimeout(() => memoizeFunc(3, 4), 1000)