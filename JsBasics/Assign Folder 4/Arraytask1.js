Array Scenario Based Questions
===================================
Scenario-Based JavaScript Array Questions 

1. Employee Management System 
Scenario: 
A company stores employee names in an array. 
Question: 
Declare an array with employee names "Rahul", "Priya", "Amit" and 
perform the following operations: 
1. Add "Sneha" to the employee list  
2. Remove the last employee from the list  
3. Add "Manager" at the beginning of the list  
4. Remove the first employee from the list 

//answer
let employeenames=["Rahul", "Priya", "Amit"];
console.log(employeenames.push("sneha"));
console.log(employeenames.pop());
console.log(employeenames.unshift("Manager"));
console.log(employeenames.shift());


2. Shopping Cart Application 
Scenario: 
An e-commerce website manages products in a shopping cart. 
Question: 
Declare an array with "Mobile", "Laptop", "Mouse" and: 
1. Add "Keyboard" to the cart  
2. Display all products in reverse order  
3. Convert all cart items into a single string separated by " | " 

//answer
let products=["Mobile", "Laptop", "Mouse"];
console.log(products.push("Keyboard"));
console.log(products.reverse());
console.log(products.join(" | " ));


3. Browser Tabs Automation 
Scenario: 
A browser automation framework tracks currently opened tabs. 
Question: 
Declare an array with "Google", "YouTube", "ChatGPT" and: 
1. Close the last opened tab  
2. Add "GitHub" as the first tab  
3. Display tabs in reverse order  
//answers
let browsertabs=["Google", "YouTube", "ChatGPT"];

console.log(browsertabs.pop());
console.log(browsertabs.unshift("GitHub"));
console.log(browsertabs.reverse());


4. Food Delivery Orders 
Scenario: 
A food delivery application maintains current orders. 
Question: 
Declare an array with "Pizza", "Burger", "Pasta" and: 
1. Add "Sandwich" to the orders  
2. Remove the first order  
3. Display all orders as a comma-separated string  

//answers
let fooddelivery=["Pizza", "Burger", "Pasta"];
fooddelivery.push("Sandwich");
fooddelivery.shift();
console.log(fooddelivery.join(","));



5. Student Attendance System 
Scenario: 
A school application maintains student attendance. 
Question: 
Declare an array with "Ankit", "Riya", "Karan" and: 
1. Add "Neha" at the beginning  
2. Remove the last student from the list  
3. Create a separate copy of the attendance list 

//answers:
let School=["Ankit", "Riya", "Karan"];
School.unshift("Neha");
School.pop();
let copy= School.slice();


6. QA Test Case Management 
Scenario: 
A QA engineer stores executed test cases. 
Question: 
Declare an array with "LoginTest", "PaymentTest", "SearchTest" and: 
1. Create another copy of the same array  
2. Extract only the first 2 test cases  
3. Display test cases in reverse order  

//ANSWERS:

let stores=["LoginTest", "PaymentTest", "SearchTest"];
let copy= stores.slice();
let copy=stores.slice(0,2);
stores.reverse();


7. Movie Recommendation App 
Scenario: 
A movie application stores recommended movies. 
Question: 
Declare an array with "Inception", "Avatar", "Titanic" and: 
1. Add "Interstellar" to the movie list  
2. Replace "Titanic" with "Jawan"  
3. Convert all movie names into a single string separated by "-"  

//

let movie=["Inception", "Avatar", "Titanic"];

movie.push("Interstellar");

let result= movie.indexOf["Titanic"];
movie[result]="Jawan"
let x =movie.join("-");


8. Product Inventory Management 
Scenario: 
An admin manages product inventory. 
Question: 
Declare an array with "Mobile", "Laptop", "Tablet", "Camera" and: 
1. Remove "Tablet" from inventory  
2. Add "Smart Watch" after "Laptop"  
3. Create a duplicate copy of updated inventory 

//answers:
let inventory=["Mobile", "Laptop", "Tablet", "Camera"];
inventory.splice(2,1);
inventory.splice(2,0);
let copy=[...inventory];


9. Online Course Platform 
Scenario: 
An online learning platform stores enrolled courses. 
Question: 
Declare an array with "JavaScript", "Playwright", "Cypress" and: 
1. Remove the first course  
2. Add "TypeScript" at the beginning  
3. Extract only the last 2 courses  

//
course=["JavaScript", "Playwright", "Cypress" ];
course.shift();
course.unshift("TypeScript");
course.slice(-2);



10. Music Playlist Application 
Scenario: 
A music app stores favorite songs. 
Question: 
Declare an array with "Song1", "Song2", "Song3" and: 
1. Display playlist in reverse order  
2. Remove the last song  
3. Add "NewSong" at the beginning  
4. Convert playlist into a single string  

playlist=["Song1", "Song2", "Song3" ];
playlist.reverse();
playlist.pop();
playlist.unshift("NewSong");
playlist.join();

11. Bug Tracking System 
Scenario: 
A software team tracks bugs using arrays. 
Question: 
Declare an array with "Bug101", "Bug102", "Bug103" and: 
1. Add "Bug104"  
2. Remove "Bug102"  
3. Create a copy of the bug list  
//

team=["Bug101", "Bug102", "Bug103"];

team.push("Bug104");
team.splice[1,1];
let copy=team.slice();


12. Daily Tasks Planner 
Scenario: 
A task planner application stores daily tasks. 
Question: 
Declare an array with "Wake Up", "Exercise", "Study" and: 
1. Add "Meeting" to the task list  
2. Remove the first task  
3. Reverse all tasks  
4. Display all tasks in a single string separated by " -> " 

planner=["Wake Up", "Exercise", "Study"];
planner.push("Meeting");
planner.shift();
planner.reverse();
planner.join(" -> " );

13. Mobile Contacts List 
Scenario: 
A mobile app stores contact names. 
Question: 
Declare an array with "Ram", "Shyam", "Mohan" and: 
1. Add "Sita" at the beginning  
2. Remove the last contact  
3. Extract only the first 2 contacts  

//

mobile=["Ram", "Shyam", "Mohan" ];
mobile.unshift();
mobile.pop();
mobile.slice(0,2);

14. Sports Team Selection 
Scenario: 
A coach manages selected players. 
Question: 
Declare an array with "Virat", "Rohit", "Gill" and: 
1. Add "Hardik" to the team  
2. Replace "Gill" with "KL Rahul"  
3. Display players in reverse order  
//
coach=["Virat", "Rohit", "Gill"];
coach.push("Hardik");
let result=coach.indexOf( "Gill");
coach[result]="KL Rahul" ;
coach.reverse();





15. Real-Time Automation Framework Scenario 
Scenario: 
An automation framework stores failed test names. 
Question: 
Declare an array with "LoginFail", "CheckoutFail", "SearchFail" and: 
1. Add "ProfileFail"  
2. Remove the first failed test  
3. Create another copy of the failed tests array  
4. Extract only the first 2 failed tests  
5. Replace "CheckoutFail" with "PaymentFail"  
6. Convert all failures into a single comma-separated string

//

failedtestnames=["LoginFail", "CheckoutFail", "SearchFail" ];
failedtestnames.push("ProfileFail");
failedtestnames.shift();
let copy=failedtestnames.join();
failedtestnames.slice(0,2)
let result=failedtestnames.indexOf("CheckoutFail");
failedtestnames[result]= "PaymentFail" ;
failedtestnames.join(",");



String Assignments
=======================
Assignment1: 
Problem: 
Count the number of words in a sentence. 
Input: “I am learning javascript” 
Output: 4 
let input= “I am learning javascript” 
let count=0;
for (let i of input.split("")){
count++;
}
console.log(count);

--------------------------------------------------------------------------------------------
Assignment2: 
Problem: 
Remove duplicate characters from a string. 
Input: “Programming” 
Output:Progamin 

let input = "Programming";
let result = "";

for (let i = 0; i < input.length; i++) {
    if (input.indexOf(input[i]) === i) {
        result += input[i];
    }
}

------------------------------------------------------
Assignment3: 
Problem: 
Capitalize the first letter of a string. 
Input: “javascript” 
Output: “Javascript” 
let input=“javascript” 
let output=input.CharAt(0).toUpperCase();

---------------------------------------------------------------------
Assignment4: 
Problem: 
Remove all spaces from a string. 
Input: “Welcome to learn playwright” 
Output:”Welcometolearnplaywright” 
let Input=“Welcome to learn playwright”;
let output=Input.replaceall(" ", "");
-----------------------------------------------------------------------

Assignment5: 
Problem: 
Find the number of characters in a string with and without using length. 

cript
let input = "javascript";
let output = input.length;

console.log(output);

let input = "javascript";
let count = 0;

for (let char of input) {
    count++;
}

console.log(count);
----------------------------------------
Assignment6: 
Problem: 
Count the number of vowels in a string. 
Input:”Javascript” 
Output: 3
let vowels=String;
let count=0;
for(let i of vowels){
    if("aeiou".includes(i.tolowercase())){
        count++;
    }

}
console.log(count);
----------------------------------------------------------------------
Assignment7: 
Problem: 
Reverse a string given string
string: 'Learn Playwright with Js'

let string='Learn Playwright with Js';
String.split('').reverse().join('');