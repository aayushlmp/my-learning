// write a program to flat an array
const nestedA = [1, 2, 3, [4, 5, [6, 7, [8, 9]], [10, 11]], 12, 13];
// without using any in build method
const faltten = (numbers: unknown[]) => {
  const result: unknown[] = [];
  for (const item of numbers) {
    if (Array.isArray(item)) {
      result.push(...faltten(item));
    } else {
      result.push(item);
    }
  }
  return result;
};
//console.log(faltten(nestedA));
//using reduce
const flatWithReduce = (numbers: any[]) => {
  return numbers.reduce((acc: any, current: any) => {
    if (Array.isArray(current)) {
      return acc.concat(flatWithReduce(current));
    }
    return acc.concat(current);
  }, []);
};
console.log(flatWithReduce(nestedA));
//=====================================================================================================================================
// count frequency
// without using any inbuild method
const letters = "aabcaacdefdsseaaaaertygdsqryundsacvfddswrtynlohvsfhydswadf";
const frequency = (str: string) => {
  const freqCount: any = {};
  for (const char of str) {
    if (freqCount[char]) {
      freqCount[char]++;
    } else {
      freqCount[char] = 1;
    }
  }
  return freqCount;
};
// using reduce
const frequencyMap = (letters: string) => {
  //const chars = letters.split('');
  return [...letters].reduce((acc: any, char: string) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});
};
console.log(frequencyMap(letters));
//=====================================================================================================================================
// get first non repeating char
// without using any inbuild method
const chars = "aayyuuassahe";
const getFirstNonRepeatingChar = (chars: string) => {
  const charCounter = new Map<string, number>();
  for (const char of chars) {
    charCounter.set(char, (charCounter.get(char) ?? 0) + 1);
  }
  const characters: any[] = [];

  for (const [char, count] of charCounter) {
    if (count === 1) {
      characters.push(char);
      if (characters.length === 2) break;
    }
  }
  return characters[1];
};
console.log(getFirstNonRepeatingChar(chars));
// get unique array
// without using any inbuild method
//=====================================================================================================================================
const numberA = [1, 2, 3, 3, 2, 4, 5, 6];
const uniqueArray = (numberA: any) => {
  // const result: any = [];
  // for (const num of numberA) {
  //   if (!result.includes(num)) {
  //     result.push(num);
  //   }
  // }
  // return result;
  //return [...new Set(numberA)];
  return numberA.filter((item: any, index: number, arr: any[]) => {
    return arr.indexOf(item) === index;
  });
};
console.log(uniqueArray(numberA));
// group by key
// without using any inbuild method
const data = [
  { name: "Test 1", age: 38 },
  { name: "Test 2", age: 39 },
  { name: "Test 6", age: 39 },
  { name: "Test 3", age: 40 },
  { name: "Test 4", age: 38 },
];
// const result = data.filter(
//   (item) => data.filter((x) => x.age === item.age).length === 1,
// );
// const result = data.filter((d) =>);
// console.log(result);
