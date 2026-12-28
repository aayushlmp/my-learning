// *********
//  *******
//   *****
//    ***
//     *
//    ***
//   *****
//  *******
// *********

const damru = (n) => {
    const counter = n * 2 - 1;
    for(let i = counter; i >= 1; i--) {
        let result = "";
       for(let j = n; j >= 1; j--) {
            result += j
       }
       console.log(j)
    }
}
damru(5);