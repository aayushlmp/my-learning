// find unique value [1, 3, 5]
const numbers = [1, 2, 2, 3, 4, 4, 5];

const result = numbers.filter((n) => {
  return numbers.filter((i) => i === n).length === 1;
});
console.log(result);
//console.log([...new Set(numbers)]);
