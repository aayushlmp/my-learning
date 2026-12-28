const debounce = (fn, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};  
const query = (query) => console.log(query);
const search = debounce(query, 1000);
search('A');
search('Aa');
search('Aay');
search('Aayu');
search('Aayus');
search('Aayush');