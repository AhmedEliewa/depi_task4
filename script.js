// 1. Function to return the type of a variable
function getType(value) {
  return typeof value;
}

// 2. Basic math operations
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (b === 0 ? "Cannot divide by zero" : a / b);

// 3. Check if value is NaN
function isValueNaN(value) {
  return Number.isNaN(value);
}

// 4. Check if number is even or odd
function isEven(num) {
  return num % 2 === 0;
}

// 5. Concatenate two strings with space
function concatStrings(str1, str2) {
  return str1 + " " + str2;
}

// 6. Convert string to uppercase
function toUpper(str) {
  return str.toUpperCase();
}

// 7. Get character at given index
function charAtIndex(str, index) {
  return index >= 0 && index < str.length ? str[index] : "Index out of range";
}

// 8. Greeting function
function greet(name) {
  return `Hello, ${name}`;
}

// 9. Check for null or undefined
function isNullOrUndefined(value) {
  return value === null || value === undefined;
}

// 10. Generate random number between two values
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

// 11. Check if number is Positive, Negative, or Zero
function checkNumberValue(num) {
  if (num > 0) return "Positive";
  if (num < 0) return "Negative";
  return "Zero";
}

// 12. Safely evaluate a math expression
function safeEval(expression) {
  try {
    let result = Function(`"use strict"; return (${expression})`)();
    return result;
  } catch (error) {
    return "Invalid expression";
  }
}
