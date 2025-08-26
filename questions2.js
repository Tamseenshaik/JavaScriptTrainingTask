//Part 2: Conditional Statements

//1. Ask the user for a number using prompt(). Check if it’s even or odd, and show the result in an alert.

//let number = prompt('Enter a number:')

//check if the number is even
// if(number % 2 == 0){
//     console.log(alert('The Number is even'));
// }
// //if the number is odd
// else{
//     console.log(alert('The Number is odd'));
// }


//2. Write a script that asks the user for their marks (out of 100).
    //* If marks ≥ 90 → Show "Grade A"
    //* If marks ≥ 75 → Show "Grade B"
    //* If marks ≥ 50 → Show "Grade C"
    //* Otherwise → Show "Fail"

// let marks = prompt('Enter your marks:')

// if(marks >= 90){
//     console.log('Grade A');
// }
// else if (marks >= 75){
//      console.log('Grade is B');
// }
//  else if(marks >= 50) {
//      console.log('Grade is C')
// }
//  else {
//      console.log('Fail');
//  }

//3.Use prompt() to ask the user for a day number (1–7). Use a switch statement to print the day name (e.g., 1 → Monday).

//  let day = prompt('enter the number')

//  switch(day){
//     case '1':
//         console.log('Monday');
//         break;
//     case '2':
//         console.log('Tuesday');
//         break;
//      case  '3':
//         console.log('Wednesday');
//         break;
//     case '4':
//         console.log('Thursday');
//         break;
//     case '5':
//         console.log('Friday');
//         break;
//     case  '6':
//         console.log('Saturday');
//         break;
//     case  '7':
//         console.log('Sunday');
//         break;
//     default:
//         console.log('Invalid Number');
// }  

//4. Use a ternary operator to ask the user for their age.
    //* If age ≥ 18 → "You are an adult"
    //* Else → "You are a minor"

// let a = prompt('Enter Your age');
// (a >=18 ) ? console.log('you are an Adult') : console.log('You are a minor');


//5. Ask the user to enter a password.
    //* If the password matches "12345", show "Login Successful".
    //* Otherwise show "Wrong Password".

// let a = prompt('Enter the Password')

// if(a = 12345){
//     console.log('Login Successful')
// }
// else{
//     console.log('Wrong Password')
// }


//6. Ask the user for a number.
    //* If the number is positive
        //* Check if it’s also even or odd.
    //* Else if the number is negative
        //* Show "Negative number".
    //* Else show "Number is zero".

// let a = prompt('Enter a Number')

// if (a > 0){
//     if(a % 2 == 0) {
//         console.log('Positive and Even number.');
//     }
//     else {
//         console.log('positive and Odd number');
//     }
// }else if (a < 0){
//     console.log('Negative number.');
//     }
//     else{
//         console.log('Number is zero.');
// }


//7. Ask the user for their age and whether they have a driving license (yes/no).
  //* If age ≥ 18
    //* If license is "yes" → Show "You can drive"
    //* Else → Show "You are eligible by age but don’t have a license"
    //* Else → Show "You are underage"

//let age = prompt('Enter your age')


// if(age>=18){
//     let dl = prompt('Do you drivers license(yes or no)')
//     if(dl == 'yes'){
//         console.log('You can drive')
//     }
//     else {
//         console.log('You are eligible by age but dont have a license')
//     }
// }
// else {
//     console.log('You are UnderAge');
// }


//8. Ask the user to enter username and password.
    //* If username = "admin"
        //* If password = "1234" → Show "Welcome Admin"
        //* Else → Show "Wrong password"
    //* Else → Show "Invalid username"

// let user = prompt('Enter the username')

// if(user == 'admin'){
//     let pwd = prompt('Enter the Password')
//     if(pwd == '1234'){
//         console.log('Welcome Admin')
//     }
//     else{
//         console.log('Wrong Password')
//     }
// }
// else {
//     console.log('Invalid username');
// }

