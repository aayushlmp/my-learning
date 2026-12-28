const promise1 = () => {
    return new Promise((resolve, reject) => {
        resolve('Prmomise 1 Resolved')
    })
}
const callOne = async () => {
    console.log('callOne start')
    const promise1Response  = await promise1();
    console.log(promise1Response)
    console.log('callOne end')
}
const callTwo = () => {
    console.log('Start')
    callOne()
    console.log('end')
}
callTwo()