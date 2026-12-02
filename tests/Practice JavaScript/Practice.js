const name = "Gaurav";
const age = 30;
const city = "New York";

if (age > 18) {
  console.log(name + " is an adult.");
} else {
  console.log(name + " is a minor.");
}

const fruits = ["apple", "banana", "orange"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// sum of array of numbers
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((total, number) => total + number, 0);
console.log("The sum of the array is: " + sum);