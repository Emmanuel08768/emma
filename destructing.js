let nums = [1,2,3,4,5]

let[first,second,...rest] = nums
console.log(rest)

const person = { name: "Ada", age: 30 };
const { name, age } = person;

console.log(name); // Output: Ada
console.log(age);  // Output: 30