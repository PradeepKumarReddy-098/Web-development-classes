// console.log(Math.floor(2.5));
// console.log(Math.floor(2.9));
// console.log(Math.ceil(2.5));
// console.log(Math.ceil(2.1));
// console.log(Math.round(2.5));
// console.log(Math.round(2.4));
// console.log(Math.trunc(4.7));

// const arr = [10, 50, 40, 90, 20];

// console.log(Math.max(1, 2, 3, 4, 5, 10, 80, 20));
// console.log(Math.min(1, 2, 3, 4, 5, 10, 80, 20));
// console.log(Math.max(...arr));
// console.log(Math.min(...arr));

// console.log(Math.abs(-8));
// console.log(Math.sqrt(49));
// console.log(Math.pow(2, 4));

// console.log(Math.random());

// console.log(Math.floor(Math.random() * 6 + 1));

// console.log(a);
// var a = 10;
// console.log(a);

// sayHi();

// function sayHi() {
//   console.log("HI, Good Morning");
// }

// greet();

// const greet = () => console.log("Hello, Good Moringing");

// function mainCounter() {
//   let count = 0;
//   return function () {
//     count++;
//     return count;
//   };
// }

// const counter = mainCounter();

// console.log(counter());
// console.log(counter());
// console.log(count);

// function createAccount(initialBalance) {
//   let balance = initialBalance;
//   return {
//     deposit(amount) {
//       balance += amount;
//       return balance;
//     },
//     withdraw(amount) {
//       if (amount > balance) {
//         return "Amount not avaliable";
//       }
//       balance -= amount;
//       return balance;
//     },
//     getBalance() {
//       return balance;
//     },
//   };
// }

// const acc = createAccount(1000);

// acc.balance = 5000;

// acc.deposit(6000);

// console.log(acc.getBalance());

// const user = {
//   firstname: "john",
//   skill: ["js", "html", "css"],
//   greet() {
//     console.log("hello");
//   },
//   sayHi: () => {
//     console.log("sondsnf");
//   },
//   address: {
//     city: "Hyderabad",
//     state: "Telangana",
//   },
// };

// function sayHI() {
//   console.log(this);
// }

// sayHI();

// const student = {
//   name: "John",
//   email: "john2gmail.com",
//   greet() {
//     return `hello i'm ${this.name} and my email is ${email} and age is ${age}`;
//   },
// };

// const teacher = {
//   name: "james",
//   email: "james@gmail.com",
//   age: 20,
// };

// teacher.greet = student.greet;

// teacher.age = 30;

// console.log(student.greet());
// console.log(teacher.greet());

// console.log(teacher);

// const user1 = {
//   name: "john",
//   age: 20,
//   role: "Student",
// };

// const user2 = {
//   name: "James",
//   age: 25,
//   role: "Teacher",
// };

// function greetUser(city) {
//   console.log(`Hello, ${this.name}, ${this.age}, ${this.role}, ${city}`);
// }
// greetUser.call(user2, "Hyderabad",'Telangana');
// greetUser.call(user1, "Hyderabad");

// greetUser.apply(user2, ["Hyderabad", "Telanagaa"]);

// const a = greetUser.bind(user1);
// a("Hyderbad");

// const b = greetUser.bind(user2);

// class User {
//   constructor(name, email) {
//     this.name = name;
//     this.email = email;
//     this.points = 0;
//   }

//   score() {
//     this.points++;
//     console.log(`${this.name} now has ${this.points} points.`);
//   }
// }

// const p1 = new User("John", "john@gmail.com");
// const p2 = new User("James", "james@gmail.com");

// p1.score();
// p1.score();
// p2.score();

// console.log(p1.points);
// console.log(p2.points);

// class BankAccount {
//   #balance = 0;
//   constructor(user, initialDeposit) {
//     this.user = user;
//     if (initialDeposit > 0) this.#balance = initialDeposit;
//   }

//   deposit(amount) {
//     if (amount < 0) return console.log("Invalid amount");
//     this.#balance += amount;
//   }

//   getBalance() {
//     return this.#balance;
//   }
// }

// const acc = new BankAccount("john", 5000);
// acc.deposit(500);

// console.log(acc.getBalance());

// class CoffeeMachine {
//   makeCoffee() {
//     this.#boilWater();
//     this.#makeCoffee();
//     console.log("coffee is ready!");
//   }

//   #boilWater() {
//     console.log("heating water...");
//   }

//   #makeCoffee() {
//     console.log("Making coffee");
//   }
// }

// const a = new CoffeeMachine();
// a.makeCoffee();

// class User {
//   constructor(name, email) {
//     this.name = name;
//     this.email = email;
//     this.points = 0;
//   }

//   score() {
//     this.points++;
//     console.log(`${this.name} now has ${this.points} points.`);
//   }
// }

// class Teacher extends User {
//   constructor(name, email, role) {
//     super(name, email);
//     this.role = role;
//   }
//   greet() {
//     console.log("Hi i'm a teacher");
//   }
// }

// const teacher1 = new Teacher("abc", "abc@gamil.com", "teacher");

// teacher1.score();
// console.log(teacher1.points);

class Animal {
  speak() {
    console.log("The animal Make a some sound");
  }
}

class Cat extends Animal {
  speak() {
    console.log("Meow");
  }
}

class Hen extends Animal {
  speak() {
    console.log("Co-co");
  }
}

const a = new Animal();
const c = new Cat();
const h = new Hen();

a.speak();
c.speak();
h.speak();
