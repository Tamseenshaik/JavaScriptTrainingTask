//1. Rearranging with splice()
    //* Start with an array ["pen", "book", "eraser", "scale"].
    //* Remove "eraser" and insert "pencil" at the same place.
    //* Show the updated array.

    let stationary = ['pen','book','eraser','scale'];
    
    stationary.splice(2,1,'pencil');
    console.log(stationary);


//2. Finding the maximum
    //* Given [10, 45, 67, 23, 89, 12], find the largest number using Math.max.apply(null, array).

    let num = new Array(10,45,67,23,89,12);
    Math.max(10,45,67,23,89,12);
    console.log(num);


//3. String to Array & Back
    //* Take a string "apple,banana,orange".
    //* Convert it into an array using split().
    //* Then convert back into a string "apple | banana | orange" using join().

let sfl = ('apple,banana,orange');

let fruits = sfl.split(',');

let newstr = fruits.join('|');
console.log(newstr);


//4. Make an array of numbers [10, 20, 30, 40, 50]. Find the position of 30 using

let sal = [10,20,30,40,50];

let index = sal.indexOf(30);
console.log(index);





// 5. Create an array of names ["Amit", "Rahul", "Sneha", "Priya"].
//     * Add one more name at the end using push().
//     * Remove the first name using shift().
//     * Show the final array in the console.
let names = ['Amit','Rahul','sneha','priya'];

names.push('tamseen');
names.shift('Amit');
console.log(names);




// 6. Make an array of numbers [100, 200, 300].
//     * Use concat() to add another array [400, 500].
//     * Show the new array in the console.

let numb = [100,200,300];
let numb1 = [400,500];

let numb2 = numb.concat(numb1);
console.log(numb2);


// 7. Create an array ["HTML", "CSS", "JavaScript"]. Use reverse() to reverse the order. Show it in an alert.


let array = ['HTML','CSS','JAVASCRIPT'];
let revarr = [].concat(array).reverse();
alert(revarr);
console.log(revarr);



// 8. Create an array of numbers [2, 4, 6, 8, 10]. Use every() to check if all numbers are even.

let tam = [2,4,6,8,10];
let checkEven = tam.every((tam) => tam % 2 == 0);
console.log(checkEven);


// 9. Create an array of ages [12, 18, 20, 25]. Use some() to check if there’s at least one person under 18.

let arrr = [12,18,20,25];
let checkUnder18 = tam.some((arrr) => arrr <= 18);
console.log(checkUnder18);
