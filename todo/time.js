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

// localStorage.setItem("username", "John");

// console.log(localStorage.getItem("username"));

// console.log("1. Logging");

// setTimeout(() => {
//   console.log("2. Logging");
// }, 1000);

// console.log("3. Logging");

// const mypromise = new Promise((resolve, reject) => {
//   // do the task which take time
//   // success -> call(resolve)
//   // failure -> call (error)
// });

// const examResult = new Promise((resolve, reject) => {
//   const marks = 95;

//   setTimeout(() => {
//     if (marks > 70) {
//       resolve("passed with " + marks);
//     } else {
//       reject("failed with: " + marks);
//     }
//   }, 2000);
// });

// function checkResult(marks) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (marks > 70) {
//         resolve("passed with " + marks);
//       } else {
//         reject("failed with: " + marks);
//       }
//     }, 2000);
//   });
// }

// async function checkExameResult() {
//   try {
//     const data = await examResult;
//     const data2 = await checkResult(90);
//     console.log("HI");
//     console.log(data);
//     console.log(data2);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log("promise is complected");
//   }
// }

// checkExameResult();
// console.log("hello");
// examResult
//   .then((msg) => console.log("Inside then block: " + msg))
//   .catch((error) => console.log("Inside catch block: " + error));

// checkResult(90)
//   .then((msg) => console.log(msg))
//   .then((data) => console.log({ promise: data, isSuccess: true }))
//   .catch((err) => console.log(err));

async function getData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/");
    if (!response.ok) {
      throw new Error(`Getting some Error: ${response.status} `);
    }
    const user = await response.json();
    console.log(user);
  } catch (error) {
    console.log("error :", error.message);
  }
}

getData();
