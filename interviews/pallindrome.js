const pallindrome = (str) => {
  let left = 0;
  let right = str.length - 1;
  const lowerCaseStr = str.toLowerCase();
  while(left < right) {
    if(lowerCaseStr[left] !== lowerCaseStr[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}
console.log(pallindrome("Racecar"))