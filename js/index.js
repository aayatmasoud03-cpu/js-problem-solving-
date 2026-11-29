// 1. Personalized Greeting
function challenge1() {
  let name = prompt("Name:");
  let age = Number(prompt("Age:"));
  console.log("Hello " + name + "! You are " + age + " years old and you were born around " + (2026 - age));
}

// 2. Currency Converter
function challenge2() {
  let egp = Number(prompt("EGP:"));
  console.log(egp + " EGP = $" + (egp / 47.22) + " USD, €" + (egp / 54.35) + " EUR, £" + (egp / 61.95) + " GBP");
}

// 3. Even or Odd
function challenge3() {
  let num = Number(prompt("Number:"));
  if (num % 2 === 0) console.log(num + " is an even number");
  else console.log(num + " is an odd number");
}

// 4. Time of Day
function challenge4() {
  let hour = 14;
  if (hour <= 11) console.log("Good morning!");
  else if (hour <= 17) console.log("Good afternoon!");
  else console.log("Good evening!");
}

// 5. Average Score
function challenge5() {
  let avg = (Number(prompt("Score 1:")) + Number(prompt("Score 2:")) + Number(prompt("Score 3:"))) / 3;
  let status = avg >= 50 ? "Pass" : "Fail";
  console.log("Average: " + avg + ", Status: " + status);
}

// 6. Simple Calculator
function challenge6() {
  let n1 = Number(prompt("Num 1:"));
  let n2 = Number(prompt("Num 2:"));
  let op = prompt("Operator (+, -, *, /):");
  switch (op) {
    case "+": console.log(n1 + " + " + n2 + " = " + (n1 + n2)); break;
    case "-": console.log(n1 + " - " + n2 + " = " + (n1 - n2)); break;
    case "*": console.log(n1 + " * " + n2 + " = " + (n1 * n2)); break;
    case "/": console.log(n1 + " / " + n2 + " = " + (n1 / n2)); break;
  }
}

// 7. Multiplication Table
function challenge7() {
  let num = Number(prompt("Number:"));
  for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
  }
}

// 8. Even Numbers
function challenge8() {
  let res = "";
  for (let i = 2; i <= 10; i += 2) res += i;
  console.log(res);
}

// 9. Factorial
function challenge9() {
  let fact = 1;
  for (let i = 5; i >= 1; i--) fact *= i;
  console.log(fact);
}

// 10. Smallest Integer
function challenge10() {
  let n = 1;
  while (n * n <= 50) n++;
  console.log(n);
}

// 11. Value Swapper
function challenge11() {
  let num1 = Number(prompt("num1:"));
  let num2 = Number(prompt("num2:"));
  num1 = num1 + num2;
  num2 = num1 - num2;
  num1 = num1 - num2;
  console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
}

// 12. Movie Access
function challenge12() {
  let age = Number(prompt("Age:"));
  let hasTicket = prompt("Ticket? (yes/no):") === "yes";
  console.log("Access granted: " + (age >= 18 || hasTicket));
}

// 13. Largest Number
function challenge13() {
  let a = Number(prompt("a:")), b = Number(prompt("b:")), c = Number(prompt("c:"));
  let max = a;
  if (b > max) {
    if (b > c) max = b;
    else max = c;
  } else if (c > max) {
    max = c;
  }
  console.log("Largest number is: " + max);
}

// 14. Salary Calculator
function challenge14() {
  let h = Number(prompt("Hours:")), r = Number(prompt("Rate:"));
  let reg = h > 40 ? 40 * r : h * r;
  let over = h > 40 ? (h - 40) * (r * 1.5) : 0;
  console.log("Regular: $" + reg + ", Overtime: $" + over + ", Total: $" + (reg + over));
}

// 15. BMI Calculator
function challenge15() {
  let w = Number(prompt("Weight:")), h = Number(prompt("Height:"));
  let bmi = w / (h * h);
  let cat = "Obese";
  if (bmi < 18.5) cat = "Underweight";
  else if (bmi <= 24.9) cat = "Normal weight";
  else if (bmi <= 29.9) cat = "Overweight";
  console.log("BMI: " + bmi + " - " + cat);
}

// 16. Shopping Cart
function challenge16() {
  let amt = Number(prompt("Amount:"));
  let tax = amt * 0.1;
  let disc = amt > 100 ? amt * 0.05 : 0;
  console.log("Subtotal: $" + amt + ", Tax: $" + tax + ", Discount: $" + disc + ", Final: $" + (amt + tax - disc));
}

// 17. ATM Simulator
function challenge17() {
  let op = Number(prompt("1:Balance, 2:Withdraw, 3:Deposit"));
  let bal = 500;
  switch (op) {
    case 1: console.log("Your balance is: $" + bal); break;
    case 2:
      let w = Number(prompt("Amount:"));
      bal -= w;
      console.log("Withdrew $" + w + ". New balance: $" + bal);
      break;
    case 3:
      let d = Number(prompt("Amount:"));
      bal += d;
      console.log("Deposited $" + d + ". New balance: $" + bal);
      break;
  }
}

// 18. FizzBuzz
function challenge18() {
  let out = "";
  for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) out += "FizzBuzz ";
    else if (i % 3 === 0) out += "Fizz ";
    else if (i % 5 === 0) out += "Buzz ";
    else out += i + " ";
  }
  console.log(out);
}

// 19. Star Pattern
function challenge19() {
  let rows = Number(prompt("Rows:"));
  for (let i = 1; i <= rows; i++) {
    let stars = "";
    for (let j = 1; j <= i; j++) stars += "*";
    console.log(stars);
  }
}

// 20. Sum of Digits
function challenge20() {
  let num = Number(prompt("Number:"));
  let sum = 0;
  do {
    sum += num % 10;
    num = (num - (num % 10)) / 10;
  } while (num > 0);
  console.log("Sum of digits: " + sum);
}