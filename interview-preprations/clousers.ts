const couter = () => {
  let count = 20;
  return () => {
    return ++count;
  };
};
const fn = couter();
console.log(fn());
console.log(fn());
