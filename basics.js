// let a = 10;
// const b = true;
// a = "abc";
// a = true;

// Primitive Data Types

let a = 20;
let b = 30;

let name = ` Pradeep`;
console.log(typeof b);
console.log(typeof name);

let isActive = true;
let active = false;
console.log(typeof isActive);

let user;
console.log(typeof user);

let newUser = null;
console.log(typeof newUser);

let largerNumber = 122349474084875n;
console.log(typeof largerNumber);

let symbol = Symbol("id");
console.log(typeof symbol);

// NON- Primative Data Types
// let userDetails = {
//   userName: "Pradeep",
//   age: 25,
//   isActive: true,
// };
// console.log(typeof userDetails);

let array = [2, 4, 8, 10, "abc", 2.5, true, null];
console.log(typeof array);

function addTwoNumbers(a, b) {
  // Function Declartion
  console.log("Calling Function");
  return a + b;
}

const addingTwoNumbers = function (a, b) {
  // Function Expression
  return a + b;
};

const areaOfrectangel = (a, b) => {
  // Arrow Functions
  return a * b;
};

let greet = "Hi good moring ";
console.log(greet + 2 + name);

console.log(2 + 2 + "2");
console.log(2 - "2");
console.log(2 - "abc");

console.log(Number("abc"));
console.log(Number(true));
console.log(typeof String(123));
console.log(Boolean(10));
console.log(parseInt("5ab10px"));

console.log(`asldj ${greet} skjdfhas ${name}`);

console.log(10 + 20);
console.log(10 - 20);
console.log(10 * 20);
console.log(10 / 20);
console.log(10 % 20);
console.log(10 ** 3);

console.log(5 < 2);
console.log("10" > 9);
console.log("apple" > "aat");

console.log(true && false);
console.log(true || false);
console.log(!false);

console.log(2 == "2");
console.log(2 === "2");

let marks = 80;

if (marks >= 90) {
  if (marks > 96) {
    console.log("A++");
  } else {
    console.log("A+");
  }
} else if (marks >= 80) {
  console.log("A");
} else {
  console.log("less then A");
}

let day = 1;

switch (day) {
  case 1:
    console.log("mon");
    break;
  case 2:
    console.log("Tue");
    break;
  case 3:
    console.log("WED");
    break;
  default:
    console.log("Not a valid Day");
}
console.log("out side the block");

for (let i = 0; i <= 5; i++) {
  if (i == 4) {
    continue;
  }
  console.log(i);
}

console.log("------");

let n = 5;
while (n > 0) {
  console.log(n);
  n--;
}
console.log("------------");
do {
  console.log("Running");
  n--;
} while (n > 0);

let arr = [2, 4, 5, 8, 10, 12, 18];
arr[1] = 3;
arr.push("abc");
console.log(arr);
arr.pop();
console.log(arr);
arr.unshift(80);
console.log(arr);
arr.shift();
console.log(arr);

console.log(arr[10], arr);
arr[10] = 100;
console.log(arr);
console.log(arr[8]);

for (let i = 0; i < arr.length; i++) {
  console.log(`${i} index value is ${arr[i]}`);
}

for (let element of arr) {
  console.log(element);
}

let userList = [
  {
    name: "john",
    age: 25,
    isActive: true,
  },
  {
    name: "john",
    age: 25,
    isActive: true,
  },
  {
    name: "john",
    age: 25,
    isActive: true,
  },
];

function greet1(name) {
  console.log(`HI ${name}, Good Morning`);
}

function greetWithWelcome(name, callback) {
  console.log("Welcome " + name);
  callback(name);
}

greetWithWelcome("John", greet1);

const userDetails = {
  name: "John",
  age: 20,
  isActive: true,
};
console.log(userDetails.age);

const now = new Date();

console.log(now.toLocaleTimeString("en-IN"));

const d = new Date(2026, 10, 28, 7, 29);

console.log(d.getMonth() + 1);

console.log(d.toLocaleString("en-IN"));

console.log(Date.now());

const double = (n) => n * n;

console.log(double(5));

let numbes = [10, 15, 20, 25, 30];

let nums = numbes.map((ele) => {
  if (ele === 10) {
    return 10;
  }
  {
    return ele + 5;
  }
});

let filterNums = numbes.filter((ele) => ele % 2 === 0);

console.log(numbes, nums, filterNums);

let result = 10 > 9 ? "Pass" : "Fails";
console.log(result);

arr1 = [10, 20, 30, 40, 50];
arr1copy = [...arr1, 55, 89, 78];

console.log(arr1copy);

const user1 = {
  name: "john",
  age: 20,
  isActive: true,
};

const user2 = {
  ...user1,
  age: 22,
  gender: "male",
};

console.log(user2);
