/*
    *####
    **###
    ***##
    ****#
    *****
*/
const patternOne = (n) => {
    for(let i = 1; i <= n; i ++) {
        let result = "";
        for(let j = 1; j <= n; j ++) {
            if(j <= i) {
                result += "*"
            } else {
                result += "#"
            }
        }
        console.log(result)
    }
    console.log("===========#######=============")
}
/*
12345
1234
123
12
1
*/
const patternThree = (n) => {
    for(let i = n; i >= 1; i--) {
        let result = "";
        for(let j = 1; j <= i; j ++) {
            result += j;
        }
        console.log(result)
    }
    console.log("===========#######=============")
}
/*
1
12
123
1234
12345
*/
const patternTwo = (n) => {
    for(let i = 1; i <= n; i ++) {
        let result = "";
        for(let j = 1; j <= i; j ++) {
            result += j;
        }
        console.log(result)
    }
    console.log("===========#######=============")
}
/*
    1
   12
  123
 1234
12345
*/
const patternFour = (n) => {
    for(let i = 1; i <= n; i ++) {
        let result = "";
        for(let j = 1; j <= n; j ++) {
            if(j <= n - i) {
                result += " "
            } else {
                result += j - (n - i)
            }
        }
        console.log(result)
    }
    console.log("===========#######=============")
}
/*
    1
   121
  12321
 1234321 
123454321
*/
const patternFive = (n) => {
    for(let i = 1; i <= n; i ++) {
        let result = "";
        for(let j = 1; j <= n; j ++) {
            if(j <= n - i) {
                result += " "
            } else {
                result += j - (n - i);
            }
        }
        //result += result.slice(0, -1).split("").reverse().join('')
        for(let k = i - 1; k >= 1; k--) {
            result += k
        }
        console.log(result)
    }
    console.log("===========#######=============")
}
patternOne(5);
patternTwo(5);
patternThree(5);
patternFour(5);
patternFive(7)