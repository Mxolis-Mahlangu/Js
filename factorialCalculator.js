// A factorial is the product of an integer and all the integers below it. For example, the factorial of 5 is 5 * 4 * 3 * 2 * 1 = 120.
// In this lab, you will create a factorial calculator that takes a number from the user and calculates the factorial of that number.

let num = 2;

function factorialCalculator(num) {
  if (num === 0 || num === 1) {
    return 1;
  }

  return num * factorialCalculator(num - 1);
}

console.log(factorialCalculator(5)); // 120

const factorial = factorialCalculator(num);
const resultMsg = `Factorial of ${num} is ${factorial}`;
console.log(resultMsg);