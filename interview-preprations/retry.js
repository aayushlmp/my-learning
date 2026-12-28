// want to retry machanism
const MAX_RETRY_COUNT = 3;
const wait = (delay) => {
    return new Promise((resolve, _) => {
        setTimeout(() => {
            resolve();
        }, delay)
    })
}

const fetchUserById = (id) => {
    return new Promise((resolve, reject)=>{
        const statusCode = 500;
        if(statusCode === 200) {
            resolve({user: {id, name: "Aayush", age: 37, city: "Bangalore"}, statusCode});
        } else {
            reject({user: null, statusCode})
        }
    })
}
const retry = async (cb, retries, delay) => {
    try {
        await wait(delay)
        return await cb(1);
    } catch(error) {
        if(retries <= MAX_RETRY_COUNT) {
            console.log(`Retrying (${retries}).... `)
            return retry(cb, retries + 1, 2000);
        }
        return new Promise((resolve, reject) => reject({...error, message: `Maximum try reached`}))
    }
}
const fetchUserWithRetries = async () => {
    try {
        const response = await retry(fetchUserById, 1, 2000);
        if(response) {
            console.log(response.user)
        }
    } catch(error) {
        console.error("Error", error)
    }
}
fetchUserWithRetries();