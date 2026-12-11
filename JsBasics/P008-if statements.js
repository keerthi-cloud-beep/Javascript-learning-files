let actualYear=2026;
if(actualYear===2026)
{

console.log(true);
}
//Imagine you want to check if someone is 18 or older.
let age = 18;
if(age == 18 || age === 18)
{
    console.log("persons age is not 18");
}
console.log("person age is  18");

//example 2
let age = 18;


if(age > 20)
    {
    console.log("person age  is   18");
      
}
console.log("the person age is  older than  18")

//
let age=20;
if(age===18)
{
console.log("the person age is 18");
}
console.log("the person age is older than 18");


//Imagine you want to check if someone is 18 or older.
let age = 18;
if(age == 18 || age === 18)
{
    console.log("persons age is  not 18");
}
console.log("person age is 18");

//example 2
let age = 18;


if(age > 20)
    {
    console.log("person age  is   18");
      
}
console.log("the person age is  older than  18")

//
let age=20;
if(age===18)
{
console.log("the person age is 18");
}
console.log("the person age is older than 18");

//1. Positive or negative: Create a variable called number. Check whether it is positive, negative, or zero.

2. Even or odd: Check whether a number is even or odd.

3. Voting age: If a person's age is 18 or above, print "You can vote". Otherwise, print "You cannot vote".

4. Largest number: Create three variables and use if statements to find the largest number.

5. Grade calculator:

90–100 = A

80–89 = B

70–79 = C

Below 70 = Fail

let num=10;
if(num%10==0||num===10||(num===-10))
    {
console.log(" the number is 0");
}

else{
    console.log("the num is positive ");
}
else
    {
console.log("the num is negative");
}


//even or odd
let num=10;
if(num%2==0||num%2===0)
{
console.log("the num is odd");
}
else{
    console.log("the num is even");
}

//voting age

let age = 18;
if(age>=18){
    console.log("the person is eligible for voting");
}else{
    console.log("the person not eligible for voting");
}

//largest number
let Marks=100
let A= 90–100;//-90

let B = 80–89;//9

let C = 70–79;//9

if(Marks<A)||( Marks<B) ||(Marks>C){
    console.log(" A is largest");
}
else  {
    console.log(" B is greater");
}
console.log("C is graetest");


//
1. Positive or Negative
Ask the user to enter a number. Check whether the number is positive, negative, or zero.//
let num=10;
if(num>0){
    console.log("positive")
}elseif(num<0){
    console.log("negative")

}else{
    console.log("Zero");

}
//2. Even or Odd
Ask the user to enter a number. Check whether it is even or odd.

let num=10;
if(num % 2 === 0)
{
    console.log("its even");
}
else{
    console.log("its odd");
}
//
3. Voting Eligibility
Ask the user for their age. If they are 18 or older, print "You can vote". Otherwise, print "You cannot vote".
let age=16;
if(age>=18)
{
    console.log("you can vote");
}else{
    console.log("you cannot vote");
}

4. Check the Temperature
Ask the user to enter the temperature.

Above 30: Print "It's hot".

Between 15 and 30: Print "It's warm".

Below 15: Print "It's cold".
let temp=50;
if(temp> 30){
    console.log("its hot");
}else if(temp >= 15 && temp <=30);
{
    console.log("its warm");
}
else
    
{
    console.log("its cold");
}

// 5. Compare Two Numbers
Ask the user to enter two numbers. Print which number is bigger, or whether they are equal.
let num1=20;
let num2=10;
if(num1 > num2){
    console.log(" num1 is greater");
}else if(num1 < num2){
console.log("num2 is greater");
}else{
    console.log("both are equal");
}
//
6. Find the Largest Number
Ask the user to enter three numbers. Use if statements to find the largest.
let num1=20;
let num2=10
let num3=5;
if(num1 > num2){
    console.log(" num1 is greater");
}else if(num1 < num2){
console.log("num2 is greater");
}else{
    console.log("num3 is greater");
}
//7. Grade Calculator
Ask the user to enter their exam marks.

90–100: Grade A

80–89: Grade B

70–79: Grade C

60–69: Grade D

Below 60: Grade F//

let Marks = 75;

if (Marks >= 90 && Marks <= 100) {
    console.log("Grade A");
} else if (Marks >= 80 && Marks < 90) {
    console.log("Grade B");
} else if (Marks >= 70 && Marks < 80) {
    console.log("Grade C");
} else if (Marks >= 60 && Marks < 70) {
    console.log("Grade D");
} else if (Marks >= 0 && Marks < 60) {
    console.log("Grade F");
} else {
    console.log("Invalid Marks");
}

//8. Password Checker
Ask the user to enter a password. If it matches "javascript123", print "Access granted". Otherwise, print "Access denied".//
let password= "javascript123";
if(password === "javascript123"||password !== "javascript123"){
    console.log("Access granted");
}else{
    console.log("Acess denied");
}
//9. Divisibility Checker
Ask the user to enter a number. Check whether it is divisible by 5, divisible by 3, divisible by both, or neither.//
let num=1
if(num % 5===0 && num % 3===0)
{
    console.log("it is divisible by both")
} 
else if(num % 5===0)
{
    console.log("it is divisible by 5");

}else if(num % 3===0)
    {
        console.log("divisble by 3");
    }
    else {
        console.log("neither");
    }
}

//10. Leap Year Checker
Ask the user to enter a year. Check whether it is a leap year.//

let year=2026;
if(year %4===0)
{
    console.log(it is  leapyear);
}
else if(year % 400 ===0){
    console.log("it is leap year");
}
else if(year%100===0)
{
    console.log(it is not leap year)
}
//
11. Simple Calculator
Ask the user for two numbers and an operator (+, -, *, /). Use if/else statements to perform the calculation.
let a=10;
let b=20;
if(a+b===0)
{
    console.log(perform addition);
}else if(a-b===0)
{
   console.log(perform subtraction);

}else if(a*b===0){
    console.log(perform multiplication);
}else{
    console.log(perform division);
}

//12. Cinema Ticket Price
Ask the user for their age.

Under 5: Free

5–12: £5

13–17: £8

18–59: £12

60 or above: £7//

let age=20;
if(age>5-12) &&(age<13-17)
{

}

//13. Login System
Ask the user to enter a username and password.

Correct username and password: "Login successful"

Correct username but wrong password: "Incorrect password"

Wrong username: "User not found"//


let username="keerthi";
let password="Rishita";
let user="keerthi";
let pwd="password";
if(user === username && pwd===password){
    console.log("Login Successful");

}
else if(user===username)&&(pwd !== Password)
    {
    console.log("Incorrect Password");
}else {
    console.log("user not found");
}

//14. Triangle Checker
Ask the user to enter three side lengths. Check whether they can form a valid triangle.//
let a=3;
let b=3;
let c=3;
if(a+b>c && b+c>a && c+a>b)
{
    console.log("valid traiangle");
}else
{
    console.log("not valid");
}

//15. BMI Calculator
Ask the user for their weight in kg and height in metres. Calculate BMI and display:

Below 18.5: Underweight

18.5–24.9: Normal

25–29.9: Overweight

30 or above: Obese//

let weight=60;
let height=1.6;
let bmi=23.4
if(bmi<18.5)
{
   console.log("underweight"); 
}
else if(bmi>18.5 && bmi<24.9)
{
    console.log("normal");
}else if(bmi>25 && bmi<29.9)
{
   console.log("overweight"); 

}
else{
   console.log("obese");  
}