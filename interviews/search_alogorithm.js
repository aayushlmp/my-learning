// #1: O(1) Constant;
const numbers = [1, 4, 7, 2, 3, 9, 5, 10, 18, 12, 15, 14, 44, 22, 33, 21, 28];
const getFirstNumber = (numbers) => {
  return numbers[0]; // Always takes 1 step, no matter how big the list is
}
// #2 O(log n) – Logarithmic Time (Binary Search);
const getNumerPositionUsingBinarySearch = (numbers, target) => {
    const sortedNumbers = [...numbers].sort((a, b) => a - b);
    //[1, 2, 3, 4, 5, 7, 9, 10, 12, 14, 15, 18, 21, 22, 28, 33, 44]
    let start = 0;
    let end = sortedNumbers.length - 1;
    while(start <= end) {
        let mid = Math.floor((start + end) / 2);
        if(sortedNumbers[mid] === target) {
            return mid;
        }
        if(sortedNumbers[mid] < target) {
            start = mid + 1;
        } else {
            end = mid - 1;
        }
        
    }
    return -1
}
console.log("Binary Search: ", getNumerPositionUsingBinarySearch(numbers, 18))
// #2 O(n) – Linear Time (Linear Search);
const getNumerPositionUsingLinearSearch = (numbers, target) => {
    let left = 0;
    let right = numbers.length - 1;
    while(left < right) {
        if(numbers[left] === target) {
            return left;
        }
        left++;
    }
    return -1
}
console.log("Linear Search: ", getNumerPositionUsingLinearSearch(numbers, 18));
/** O(1) direct index if sorted */
const nums = Array.from({ length: 10_000_000 }, (_, i) => i);
const getNumerPosition = (nums, target) => {
  const start = nums[0];
  const index = target - start;
  if (index >= 0 && index < nums.length && nums[index] === target) {
    return index;
  }
  return -1;
}
console.log(getNumerPosition(nums, 10289))

