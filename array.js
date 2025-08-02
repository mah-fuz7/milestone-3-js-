let number=[1,5,8,57,54,585,55,58]
let animal=['tiger','cat','dog','fox','quala']
// push:add  an element in the string
number.push(206159);
console.log(number);

// pop: remove last element from an array

animal.pop()
console.log(animal);

// toString:convert an array in to string

animal.toString()
// console.log(animal); problem face

// shift :remove first element from an array

animal.shift()
console.log(animal);

// unshift:add one or more element in the beginning of an array
animal.unshift('rino','deer','hare')
console.log(animal);

// slice: slice an portion of an array
// ** main array will not change
// arrayName.slice(starting index of array,ending index of array);
// end item is not include your new slice array
// you have to decler new array to store your slice item and the print them

let fastAnimal=animal.slice(2,4);
console.log(fastAnimal);

// In JavaScript, splice() is a method used with arrays to add, remove, or replace elements.
// array.splice(start, deleteCount, item1, item2, ...)
// it change the orginial array

console.log(animal)
let newAnimal =animal.splice(2,3,"zebra","panda","hayna");

console.log(newAnimal);
console.log(animal);