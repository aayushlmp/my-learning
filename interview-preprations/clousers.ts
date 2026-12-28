const couter = () => {
  let count = 20;
  return () => {
    return ++count;
  };
};
const fn = couter();
console.log(fn());
console.log(fn());
const greet = (greet: string) => {
  return (name: string) => {
    return `${greet} ${name}`;
  };
};

const greetMorning = greet("Morning!");
console.log(greetMorning(`Aayush`));
