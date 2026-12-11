1.Prime Number
Problem Statement:
Write a JavaScript program to check whether a given number is prime or not using a loop.

let num = 13;
let i;

for (i = 2; i < num; i++) {
    if (num % i == 0) {
        console.log("Not Prime");
    }
}

if (i == num) {
    console.log("Prime");
}

//

2.Print Even Numbers
Problem Statement:
Write a JavaScript program to print all even numbers between 1 and 50 using a loop.


for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

3)3.Multiplication Table
Problem Statement:
Write a JavaScript program that accepts a number and prints its multiplication table from 1 to 10.
let num = 5;

for (let i = 1; i <= 10; i++) {
    console.log(num * i);
}

4)4.Factorial Number
Problem Statement:
Write a JavaScript program to calculate the factorial of a given positive integer using a loop.

let num = 5;
let fact = 1;

for (let i = 1; i <= num; i++) {
    fact = fact * i;
}

console.log("Factorial", fact);

5.Count Digits
Problem Statement:
Write a JavaScript program to count the total number of digits present in a given number using a loop.
let num = 12345;
let count = 0;

while (num > 0) {
    num = Math.floor(num / 10);
    count++;
}

console.log("Total", count);

6.Stop the Loop at a Specific Number
Problem Statement:
Write a JavaScript program to print numbers from 1 to 20. Use the break statement to terminate the loop when the number reaches 10
for (let i = 1; i <= 20; i++) {
    if (i == 10) {
        break;
    }
    console.log(i);
}
7.Skip Even Numbers
Problem Statement:
Write a JavaScript program to print numbers from 1 to 20, but skip all even numbers using the continue statement.
for (let i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        continue;
    }
    console.log(i);
}
8.Print a 5 × 5 Star Pattern
Problem Statement:
Write a JavaScript program using nested loops to print a square containing 5 rows and 5 columns of stars.
*****
*****
*****
*****
*****

for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= 5; j++) {
        row += "*";
    }

    console.log(row);
}


9.Decreasing Star Pattern
Problem Statement:
Write a JavaScript program using nested loops to print the following pattern:

*****
****
***
**
*
* for (let i = 5; i >= 1; i--) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}