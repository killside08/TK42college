console.log("=== Завдання 1 ===");

console.log(a); // undefined — var піднімається на початок області видимості та отримує значення undefined
var a = 10;

try {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
} catch (err) {
  console.log("b:", err.name + ":", err.message);
}
let b = 20;

try {
  console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ)
} catch (err) {
  console.log("c:", err.name + ":", err.message);
}
const c = 30;


console.log("\n=== Завдання 2 ===");

function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }

  console.log(x); // 5 — var має функціональну область видимості (доступна у всій testScope)

  try {
    console.log(y); // ReferenceError: y is not defined (блочна область видимості)
  } catch (err) {
    console.log("y:", err.name + ":", err.message);
  }

  try {
    console.log(z); // ReferenceError: z is not defined (блочна область видимості)
  } catch (err) {
    console.log("z:", err.name + ":", err.message);
  }
}

testScope();


console.log("\n=== Завдання 3 ===");

console.log(5 + "5");        // "55" — конкатенація рядка
console.log("5" - 2);        // 3 — рядок "5" приводиться до числа 5
console.log(true + false);   // 1 — true -> 1, false -> 0
console.log(null + 1);       // 1 — null при числових операціях -> 0
console.log(undefined + 1);  // NaN — undefined при приведенні до числа -> NaN
console.log(0 == false);     // true — нестроге порівняння приводить обидва значення до 0
console.log(0 === false);    // false — строге порівняння: number !== boolean


console.log("\n=== Завдання 4 ===");

const person = {
  name: "John",
  age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" } — властивості об'єкта змінювати можна

try {
  person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable
} catch (err) {
  console.log("Переприсвоєння person:", err.name + ":", err.message);
}

// Використання Object.freeze() для заморожування властивостей об'єкта
const frozenPerson = {
  name: "John",
  age: 30
};
Object.freeze(frozenPerson);

frozenPerson.age = 31;
frozenPerson.city = "New York";
delete frozenPerson.name;
console.log(frozenPerson); // { name: "John", age: 30 } — зміни властивостей заблоковані


console.log("\n=== Завдання 5 ===");

function checkType(value) {
  return typeof value;
}

console.log(checkType(10));      // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null));    // "object"