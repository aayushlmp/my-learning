// output should be like
//                 *
//                ***
//               *****
//              *******
//             *********
const pyramidOne = (n) => {
  for (let i = 1; i <= n; i++) {
    const num = i + i - 1;
    let pattern = "";
    for (let j = 1; j <= n; j++) {
      if(j <= n - i){
        pattern += " ";
      }
    }
    pattern += "*".repeat(num);
    console.log(pattern)
  }
};
pyramidOne(5);
