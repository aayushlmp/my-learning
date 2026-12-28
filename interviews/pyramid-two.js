// output should be like
//                 1
//                121
//               12321
//              1234321 
//             123454321


const pyramid = (n) => {
  for(let i = 1; i <= n; i++) {
    let pattern = "";
    for(let j = 1; j <= n; j++) {
      if(j <= n - i) {
        pattern += " "
      } else {
        pattern += j - (n - i);
      }
    }
    for(let k = 1; k <= i; k++) {
      if(k - i < 0) {
        pattern += i - k
      }
    }
    //pattern = pattern + [...pattern.trim()].reverse().slice(1, [...pattern.trim()].reverse().length).join("");
    console.log(pattern)
  }
}
pyramid(7)