// ==========================================
// Завдання 1: Ромб із цифр заданого розміру n
// ==========================================
console.log("=== Завдання 1 ===");
let n1 = parseInt(prompt("Завдання 1. Введіть розмір ромба (n):"));

if (!isNaN(n1) && n1 > 0) {
    let diamond = "";

    // Верхня частина ромба (включно з центральним рядком)
    for (let i = 1; i <= n1; i++) {
        let row = "";
        for (let s = 1; s <= n1 - i; s++) {
            row += " ";
        }
        for (let j = 1; j <= i; j++) {
            row += j;
        }
        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }
        diamond += row + "\n";
    }

    // Нижня частина ромба
    for (let i = n1 - 1; i >= 1; i--) {
        let row = "";
        for (let s = 1; s <= n1 - i; s++) {
            row += " ";
        }
        for (let j = 1; j <= i; j++) {
            row += j;
        }
        for (let j = i - 1; j >= 1; j--) {
            row += j;
        }
        diamond += row + "\n";
    }

    console.log(diamond);
} else {
    console.log("Помилка: введено некоректне число для ромба.");
}


// ==========================================
// Завдання 2: Числовий ряд та сума S = 1 + 1/2 + ... + 1/n
// ==========================================
console.log("=== Завдання 2 ===");
let n2 = parseInt(prompt("Завдання 2. Введіть натуральне число n для обчислення суми ряду:"));

if (!isNaN(n2) && n2 > 0) {
    let sum = 0;
    let seriesStr = "S = ";

    for (let i = 1; i <= n2; i++) {
        sum += 1 / i;
        seriesStr += (i === 1) ? "1" : ` + 1/${i}`;
    }

    console.log("Ряд:", seriesStr);
    console.log("Сума ряду:", sum.toFixed(4));
    alert(`Завдання 2.\n${seriesStr}\nСума ряду: ${sum.toFixed(4)}`);
} else {
    console.log("Помилка: введено некоректне значення n.");
}


// ==========================================
// Завдання 3: Гра «Вгадай число» (від 1 до 20)
// ==========================================
console.log("=== Завдання 3 ===");
const secretNumber = Math.floor(Math.random() * 20) + 1;
let userGuess;
let attempts = 0;

do {
    let input = prompt("Завдання 3. Вгадайте число від 1 до 20:");
    
    if (input === null) {
        console.log("Гру скасовано користувачем.");
        break;
    }

    userGuess = parseInt(input);
    attempts++;

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 20) {
        alert("Будь ласка, введіть коректне число в діапазоні від 1 до 20!");
    } else if (userGuess < secretNumber) {
        alert("Більше!");
    } else if (userGuess > secretNumber) {
        alert("Менше!");
    } else {
        alert(`Вітаємо! Ви вгадали число ${secretNumber} з ${attempts}-ї спроби!`);
        console.log(`Гра завершена. Загадане число: ${secretNumber}, кількість спроб: ${attempts}.`);
    }
} while (userGuess !== secretNumber);