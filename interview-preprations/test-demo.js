console.log([] === []);
const a = [];
const b = []
const c = b
console.log(a === b)
console.log(b === c)
//call bind and apply
const user = {name: "Aayush"}
function getName() {
    console.log(this.name)
}
function greet(greeting) {
    console.log(greeting, this.name)
}
const fName = greet.call({name: "Rishu"}, "Hi")
const newName = greet.bind({name: "Rishu"}, "Welcome")
//newName.call({name: "demo"})
console.log(fName);
console.log(newName())

const arrowThis = {
    name: "demo",
    age: 20,
    welcome: () => {
        console.log(this)
        return () => {
            return `Welcome ${this.name}`
        }
    }
}
const welcomeMessage = arrowThis.welcome()
console.log(welcomeMessage())