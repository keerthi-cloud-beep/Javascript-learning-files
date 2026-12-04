
=================================================
JavaScript Practice: Type Coercion & Explicit Conversion
===========================================================

Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
Calculate the total price.

Expected Output:
1500
-----------------------------------
let price = "500";
let quantity = "3";
let total= Number(price) *Number(quantity);
console.log(price);//500
console.log(quantity);//3
console.log(total);//1500
o/p is 1500
=====================================================

Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
Calculate the final price.

Expected Output:
1200
-----------------------------------------------
let price = "1000";
let tax = "200";
let final price= Number(price) + Number(tax);
console.log(price);//1000
console.log(tax);//200
console.log(final price);//1200
o/p is 1200
=====================================================

Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
//What will be the output of://
console.log(actual + expected);
--------------------------------------------
Answer:
console.log(actual );//100
console.log(expected);//20
console.log(actual + expected);//string+ so cancationation
o/p is 10020
========================================================


Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
//What will be the output of://
console.log(actual - expected);
---------------------------------------------
console.log(actual );//100
console.log(actual );//20
console.log(actual - expected);//string- so no cancationation
o/p is 100-20=80
=============================================================
Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100"; 
let expectedPrice = 100;


Check the result of:
console.log(actualPrice == expectedPrice);
console.log(actualPrice === expectedPrice);
----------------------------------------------------------------
let actualPrice = "100";
console.log(actualPrice);
console.log(typeof actualPrice);//string 
let expectedPrice = 100;
console.log(expectedPrice);
console.log(typeof expectedPrice);//number
if(Number(actualPrice) === expectedPrice)
{
    console.log("price matched");//true
}else 
{
    console.log("price not matched");// false
}
========================================================================

Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);

Modify the code so that the assertion gives:
true
--------------------------------------------------
o/p will be console.log(Number(actualPrice) === expectedPrice);//
if(Number(actualPrice)=== expectedPrice)
{
    console.log("true");
    
}
else
{
    console.log("false");
}
=======================================================

Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number
------------------------------------------------------
let timeout = "30000";
let num=Number(timeout);
console.log(num);//3000
console.log(typeof num);//number
=========================================================================
Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345
----------------------------------------
let orderId = 12345;
let odd=String(12345);//"12345"
let str="ORDER-"+ odd;
console.log(str);//12345
console.log(typeof str);//string
===========================================================
Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.

Expected Output:
true
boolean
-----------------------------------------------------
let status = "true";
let actualboolean=Boolean(status);
console.log(actualboolean);
console.log(typeof actualboolean);
========================================================================

Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;
--------------------------------------------
input=quanity==expectedquantity// string is not equal to numnber 5
o/p= falsy
let quantity = "5";
let expectedQuantity = 5;
let result= Number(quantity)
console.log(result);//5
let actualquantity=(result===expectedquantity);
console.log(actualquantity);//5
==================================================

Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:
1498
-------------------------------
let price = "799";
let quantity = "2";
let discount = "100";
let sp=Number(price);
let sq=Number(quantity);
let di=Number(discount);
let result=sp*sq-di;
console.log(result);
result:1498
===================================================================


Conditional Satements Program
=================================
Assignment1: 
Problem: 
Write a JavaScript program to check whether a number is even or odd. 
let number=10;

if(number % 2 === 0)
{
    console.log( number +" is even");
}
else{
console.log( number + "is odd");
}

Assignment2: 
Problem: 
Print the day of the week based on number (1–7). 
What you will use here? If-else or switch case? 
switch Case
let day = 1;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number");
}

Assignment 3: 
Problem: Write .js script that evaluates a test case result based on HTTP 
response status code the program should use Nester if..else statements to 
determine result message.  
Instructions:  
1.create a new file named testResult.js Inside the file declare variable to store 
status code Let responseCode=200;  
2.use if else Nested statements to evaluate response code and print status 
message  
3.Use the following logic for result evaluation: I 
f response Code is 100-199→print: Informational  
If response Code is 200-299→print: successful  
If response Code is 300-399→print: Redirectional  
If response Code is 400-499 →print: Client Error 
If response Code is 500-599→print: Server Error For any other code →print 
Unkown Status code  
4.Run script using node testResult.js  

Assignment 4
Problem:  Write a script that suggests what clothing to wear based on the 
current temperature The program should use if...else or if...else if statements to 
determine the suggestion.  
Instructions: 1. Create a new file named weather.js. Inside the file, declare a 
variable to store the temperature,  
for example: let temperature = 28;  
2. Use if...else or if...else if statements to decide and print the clothing 
suggestion based on the temperature 
3. Use the following logic for clothing suggestion:  
If temperature is above 35°C Print: wear light cotton clothes  
◦ If temperature is between 20°C and 35°C Pint: Normal casual wear  
○ If temperature is between 10°C and 19°C Print: Wear a jacket  
○ If temperature is below 10°C Print: stay indoors, it's too cold! Run the script 
using: node weather.js  
Test Cases to Try: • temperature = 40 • temperature = 28 . temperature- 15  

Assignment5:  
Problem: Create a Javascript that checks whether the given username and 
password match the predefined login credentials using simple variables 
Instructions:  
1. Greate a new file named login.js.  
2. Inside the file, do the following: Declare two variables for user input: let 
enteredUsername = "Priyanka"; // Keep changing  
let enteredPassword = "Nigade":;//Keep changing (Change "some _ value" to 
simulate different test cases.)  
Declare two predefined credentials:  
const correctusername = "admin@emalil.com",  
const correctPassword = "admin@123";  
3. Use an if...else statement to compare: If both enteredusername and 
enteredPassword match the correct credentials, print: Login Successful 
Otherwise, print: Invalid credentials Run the script using: node login.js