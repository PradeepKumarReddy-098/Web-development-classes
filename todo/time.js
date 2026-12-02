// setTimeout(useCallback, delayInmilliseconds);

// const abc = setTimeout(() => {
//   console.log("Printing after 5 seconds");
// }, 5000);

// clearTimeout(abc);
// function sayHi(name) {
//   console.log("HI " + name);
// }

// setTimeout(sayHi, 3000, "John");

// setInterval(callback, 1000);

// let count = 1;

// const id = setInterval(() => {
//   console.log(count);
//   if (count === 10) {
//     clearInterval(id);
//     console.log("stopped!");
//   }
//   count++;
// }, 2000);

// const userDetails = {
//   name: "john",
//   age: 20,
//   isActive: true,
// };

// const jsonData = JSON.stringify(userDetails);

// console.log(typeof JSON.stringify(userDetails));
// console.log(typeof JSON.parse(jsonData));

// const jsonArr = JSON.stringify([1, 2, 3]);
// console.log(typeof JSON.stringify([1, 2, 3]));
// console.log(typeof JSON.parse(jsonArr));

localStorage.setItem("username", "John");

console.log(localStorage.getItem("username"));
