// #1


console.log("" + 1 + 0); // 10 (is a string)
console.log(true + false); // 1
console.log(6 / "3"); // 1
console.log("2" * "3"); // 6
console.log(4 + 5 + "px"); //9px
console.log("$" + 4 + 5); //$45
console.log("4" - 2); //2
console.log("4px" - 2); //NaN
console.log("  -9  " + 5); //  -9   5 (+ is string concatenation)
console.log("  -9  " - 5); // -14  (- converts it into a number)
console.log(null + 1); // 1
console.log(undefined + 1); //NaN
console.log(" \t \n" - 2); // -2


// #2

let three = "3";
let four = "4";
let thirty = "30";
// What is the value of the following expressions?
let addition = three + four;          // "34" (string concatenation: "3" + "4")
let multiplication = three * four;    // 12 (numeric multiplication: 3 * 4)
let division = three / four;          // 0.75 (numeric division: 3 / 4)
let subtraction = three - four;       // -1 (numeric subtraction: 3 - 4)
let lessThan1 = three < four;         // true (numeric comparison: 3 < 4)
let lessThan2 = thirty < four;        // false (numeric comparison: 30 < 4)


console.log(addition);
console.log(multiplication);
console.log(division);
console.log(subtraction);
console.log(lessThan1);
console.log(lessThan2);

//# 3


if (0) {
  console.log("#1: zero is true");
}
// 0 is false, not logged

if ("0") {
  console.log("#2: zero string is true");
}
// "0" is a string, logged because strings read as true

if (null) {
  console.log("#3: null is true");
}
// null reads as false, not logged

if (-1) {
  console.log("#4: negative is true");
}
// -1 is a number regardless of positive or negative, logged

if (1) {
  console.log("#5: positive is true");
}
// Same as the last expression, logged



// #4

let a = 2,
  b = 3;

let result = `The sum of ${a} and ${b} is ${a + b < 10 ? "less than 10" : "greater than 10"}`;

console.log(result); // "The sum of 2 and 3 is less than 10"

//#5



// Original function declaration
function getGreeting(name) {
  return `Hello, ${name}!`;
}

// a) Function expression syntax
const getGreetingExpression = function (name) {
  return `Hello, ${name}!`;
};

// b) Arrow function syntax
const getGreetingArrow = (name) => `Hello, ${name}!`;

console.log(getGreeting("World"));
console.log(getGreetingExpression("World"));
console.log(getGreetingArrow("World"));


//#6


const westley = {
  name: "Westley",
  numFingers: 5,
};

const rugen = {
  name: "Count Rugen",
  numFingers: 6,
};

const inigo = {
  firstName: "Inigo",
  lastName: "Montoya", // a) Add a lastName property
  greeting(person) {
    // b) Update this greeting to include lastName
    let greeting = `Hello, ${person.name}. My name is ${this.firstName} ${this.lastName}. `;
    console.log(greeting + this.getCatchPhrase(person));
  },
  getCatchPhrase(person) {
    // c) Complete this method
    if (person.numFingers === 6) {
      return "You killed my father. Prepare to die.";
    } else {
      return "Nice to meet you.";
    }
  },
  // d) Bonus: Arrow + ternary version (not used in greeting, just for demo)
  getCatchPhraseArrow: (person) =>
    person.numFingers === 6
      ? "You killed my father. Prepare to die."
      : "Nice to meet you.",
};

inigo.greeting(westley);
inigo.greeting(rugen);
console.log(inigo.getCatchPhraseArrow(westley));
console.log(inigo.getCatchPhraseArrow(rugen));


//#7



const basketballGame = {
  score: 0,
  fouls: 0, // c) Add a fouls property

  freeThrow() {
    this.score++;
    return this; // enable chaining
  },
  basket() {
    this.score += 2;
    return this; // enable chaining
  },
  threePointer() {
    this.score += 3;
    return this; // enable chaining
  },
  commitFoul() {
    this.fouls++;
    return this; // enable chaining
  },
  halfTime() {
    console.log(`Halftime score is ${this.score}. Fouls: ${this.fouls}.`);
    return this; // optional chaining
  },
  fullTime() {
    console.log(`Fulltime score is ${this.score}. Fouls: ${this.fouls}.`);
    return this;
  },
};

// Test chaining
basketballGame
  .basket()
  .freeThrow()
  .freeThrow()
  .basket()
  .threePointer()
  .commitFoul()
  .commitFoul()
  .halfTime()
  .threePointer()
  .basket()
  .commitFoul()
  .fullTime();


  //#8




const sydney = {
  name: "Sydney",
  population: 5_121_000,
  state: "NSW",
  founded: "26 January 1788",
  timezone: "Australia/Sydney",
};

function printCityInfo(city) {
  for (let key in city) {
    console.log(`${key}: ${city[key]}`);
  }
}

console.log("Sydney:");
printCityInfo(sydney);

const richmond = {
  name: "Richmond",
  population: 226_610,
  state: "VA",
  founded: "1742",
  timezone: "America/New_York",
};

console.log("\nRichmond:");
printCityInfo(richmond);


//#9




let teamSports = ["Hockey", "Cricket", "Volleyball"];
let dog1 = "Bingo";
let cat1 = { name: "Fluffy", breed: "Siberian" };

// a) Create `moreSports` equal to `teamSports` and add new sports to `moreSports`.
let moreSports = teamSports;
moreSports.push("Basketball", "Soccer");

// b) Create `dog2` equal to `dog1` and give `dog2` a new value.
let dog2 = dog1;
dog2 = "Rover";

// c) Create `cat2` equal to `cat1` and change `cat2`'s `name` property.
let cat2 = cat1;
cat2.name = "Whiskers";

// d) Print the original `teamSports`, `dog1`, and `cat1` variables to the console. Have they changed? Explain why or why not in a comment.
console.log("teamSports:", teamSports); // changed, because arrays are reference types
console.log("dog1:", dog1);             // unchanged, strings are primitives (copied by value)
console.log("cat1:", cat1);             // changed, objects are reference types

// e) Refactor the code for `moreSports` and `cat2` to create _true copies_, so the original variables remain unchanged. (Hint: look up the spread operator `...`).
let moreSportsCopy = [...teamSports]; // spread operator for arrays
moreSportsCopy.push("Tennis");

let cat2Copy = { ...cat1 }; // spread operator for objects
cat2Copy.name = "Snowball";

console.log("moreSportsCopy:", moreSportsCopy);
console.log("teamSports (after copy changes):", teamSports);
console.log("cat2Copy:", cat2Copy);
console.log("cat1 (after copy changes):", cat1);


//#10



// Constructor Function
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.human = true;
}

// d) Add canDrive to prototype
Person.prototype.canDrive = function () {
  return this.age >= 16;
};

// a) Create two new people using Person
const alice = new Person("Alice", 15);
const bob = new Person("Bob", 20);

console.log(`${alice.name} can drive?`, alice.canDrive());
console.log(`${bob.name} can drive?`, bob.canDrive());

// b) Rewrite as class
class PersonClass {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.human = true;
  }

  // d) Add canDrive method
  canDrive() {
    return this.age >= 16;
  }
}

// c) Create a third person using PersonClass
const charlie = new PersonClass("Charlie", 17);

console.log(`${charlie.name} can drive?`, charlie.canDrive());
