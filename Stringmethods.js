let text="hello programming"
console.log(text.length) //length of the string -17
console.log(text.trim())
console.log(text.toUpperCase())//to convert the string to uppercase - HELLO PROGRAMMING

console.log(text.charAt(2)) //to get the character at a specific index - 1

console.log(text.indexOf('l'))//to get the index of a specific character -2
console.log(text.lastIndexOf('l'))//to get the last index of a specific character - 3

console.log(text.includes('program'))//to check if a string contains a specific substring- true
console.log(text.startsWith('hello'))//to check if a string starts with a specific substring- true
console.log(text.endsWith('ing'))//to check if a string ends with a specific substring - true

console.log(text.slice(6,13))//to get a substring from a string (similar to substring but accepts negative indices) - programming
console.log(text.substring(6,13))//to get a substring from a string (similar to slice but does not accept negative indices) - programming
console.log(text.replace('programming','world'))//to replace a specific substring with another substring - hello world

let fruits="apple,banana,orange"
let fruitArray=fruits.split(',')//to split a string into an array based on a specific delimiter - ['apple', 'banana', 'orange']
console.log(fruitArray)