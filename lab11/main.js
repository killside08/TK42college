// Завдання 1: Функція обчислення суми чисел від 1 до n
function calculateSum(n) {
  if (n < 1) {
    return 0;
  }

  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

console.log("Завдання 1 — calculateSum(5):", calculateSum(5)); // 15

// Завдання 2: Функціональний вираз множення двох чисел
const multiply = function (a, b) {
  return a * b;
};

console.log("Завдання 2 — multiply(4, 3):", multiply(4, 3)); // 12

// Завдання 3: Стрілкова функція піднесення числа a до степеня b
const power = (a, b) => a ** b;

console.log("Завдання 3 — power(2, 4):", power(2, 4)); // 16

// Завдання 4: Рекурсивна функція обчислення гармонічного ряду H_n
function harmonicSeries(n) {
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  return harmonicSeries(n - 1) + 1 / n;
}

console.log("Завдання 4 — harmonicSeries(4):", harmonicSeries(4)); // 2.0833333333333335

// Завдання 5: Функція-замикання для створення множника
function createMultiplier(multiplier) {
  return function (number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
console.log("Завдання 5 — double(7):", double(7)); // 14

// Завдання 6*: Функція застосування колбеку до елементів Set
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}

// Приклад використання
const numbersSet = new Set([1, 2, 3, 4]);
const squaredValues = [];

processSet(numbersSet, (value) => {
  squaredValues.push(value * value);
});

console.log("Завдання 6 — squaredValues:", squaredValues); // [1, 4, 9, 16]
```[cite: 1, 2]