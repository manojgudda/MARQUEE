

// let res = arr.reduce((max,curr)=>{ return curr > max ? curr : max;} ,arr[0])

// console.log(res);\

// let res = arr.reduce(function (max, val) {
//     if (max < val) {
//         return val
//     }
//     return max;
// }, arr[0])
// console.log(res)

// const arr = [10, 99, 78, 43, 1];

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const sum = numbers
//   // 1. Remove all odd numbers (keep only evens)
//   .filter(num => num % 2 === 0) 
  
//   // 2. Square the remaining even numbers
//   .map(num => num * num) 
  
//   // 3. Return the sum of all those squared numbers
//   .reduce((accumulator, currentValue) => accumulator + currentValue, 0); 

// console.log(sum); // Expected output: 220
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let res = numbers.filter((num) =>{
    return num % 2 === 0;
})
.map((num)=>{
    return num * num;
})
.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
})

console.log(res); // Expected output: 220POR