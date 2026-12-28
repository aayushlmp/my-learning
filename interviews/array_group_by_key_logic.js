// write a function to groupBy User according to key(i.e city, age)

const users = [
    {
        name: 'Name A',
        age: 28,
        city: 'Bangalore'
    },
    {
        name: 'Name B',
        age: 29,
        city: 'Bangalore'
    },
    {
        name: 'Name C',
        age: 28,
        city: 'Noida'
    },
    {
        name: 'Name D',
        age: 32,
        city: 'Gurugram'
    },
    {
        name: 'Name E',
        age: 23,
        city: 'Pune'
    },
    {
        name: 'Name F',
        age: 40,
        city: 'Noida'
    }
];
// 1: Without reduce
const userGroupByKey = (users, key) => {
    if(!users || !key) console.error(`Invalid parameters or Missing key`);

    const result = {};
    for(user of users) {
        const rKey = user[key];
        if(!result[rKey]){
            result[rKey] = [];
        }
        result[rKey].push(user);
    }
    return result;
};
// 2: with reduce method
const userGroupByKeyUsingReduce = (users, key) => {
    return users.reduce((acc, user) => {
        const rKey = user[key];
        acc[rKey] = !acc[rKey] ? [user] : [...acc[rKey], user]
        return acc;
    }, {})
}
console.log(userGroupByKey(users, 'city'))
console.log(userGroupByKeyUsingReduce(users, 'age'))