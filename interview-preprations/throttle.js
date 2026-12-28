const throttle = (fn, delay) => {
  let throttle = false;
  return (...args) => {
    if (!throttle) {
      throttle = true;
      setTimeout(() => {
        throttle = false;
        fn(...args);
      }, delay);
    }
  };
};
const search = throttle((query) => console.log(query), 1000);
search('A');
search('Aa');
search('Aay');
search('Aayu');