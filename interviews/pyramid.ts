const printPyramid1 = (n: number = 10) => {
  // output should be like
  //                 *
  //                ***
  //               *****
  //              *******
  //             *********
  for (let i = 1; i <= n; i++) {
    let pyramid = "";
    for (let j = 1; j <= n + i - 1; j++) {
      if (j <= n - i) {
        pyramid += " ";
      } else {
        pyramid += "*";
      }
    }
    console.log(pyramid);
  }
};
printPyramid1(5);
const printPyramid2 = (n: number = 10) => {
  // output should be like
  // 1
  // 12
  // 123
  // 1234
  // 12345
  for (let i = 1; i <= n; i++) {
    let pyramid = "";
    for (let j = 1; j <= i; j++) {
      pyramid += j;
    }
    console.log(pyramid);
  }
};
//printPyramid2(10);
const printPyramid3 = (n: number = 5) => {
  // output should be like
  //     1
  //    12
  //   123
  //  1234
  // 12345
  for (let i = 1; i <= n; i++) {
    let pyramid = "";
    for (let j = 1; j <= n; j++) {
      if (j <= n - i) {
        pyramid += " ";
      } else {
        pyramid += j - (n - i);
      }
    }
    console.log(pyramid);
  }
};
//printPyramid3(10);
