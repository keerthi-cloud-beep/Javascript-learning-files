
let enteredUsername = "Priyanka"; 
let enteredPassword = "Nigade";   

const correctUsername = "admin@email.com";
const correctPassword = "admin@123";

if (
    enteredUsername === correctUsername &&
    enteredPassword === correctPassword
) {
    console.log("Login Successful");
} else {
    console.log("Invalid credentials");
}