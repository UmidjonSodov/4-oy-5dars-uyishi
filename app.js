// function getLevel2(n) {
//     let arr = [];
//     for (let i = 1; i <= n; i++) {
//         arr.push(2 ** i);
//     }
//     return arr;
// }

// console.log(getLevel2(5)); 


// 2-masala

// function newArray(n, A, B) {
//     let arr = [A, B];

//     for (let i = 2; i < n; i++) {
   
//         let sum = 0;
//         for (let j = 0; j < i; j++) {
//             sum += arr[j];
//         }
//         arr.push(sum);
//     }

//     return arr;
// }

// console.log(newArray(5, 2, 3)); 



// 3-masala


// function Array(arr) {
//     let reversed = [];
//     for (let i = arr.length - 1; i >= 0; i--) {
//         reversed.push(arr[i]);
//     }
//     return reversed;
// }

// console.log(Array([1, 2, 3, 4, 5])); 


// 4-masala


// function Numbers(arr) {
//     let smtech = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 !== 0) { 
//             smtech.push(arr[i]);
//         }
//     }

//     console.log(smtech.join(" "), "toqlar soni =", smtech.length);
// }


// Numbers([4, 5, 7, 8, 6, 9]);


// 5-masala
// function evenThenOdd(arr) {
//     let evens = [];
//     let smtech = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             evens.push(arr[i]);
//         } else {
//             smtech.push(arr[i]);  
//         }
//     }

//     smtech.reverse(); 

//     let rult = evens.concat(smtech);
//     console.log(rult.join(" "));
// }


// evenThenOdd([4, 5, 7, 8, 6, 9]);


// 6-masala

// function elements(arr) {
//     for (let i = 0; i < arr.length; i += 2) {
//         console.log(arr[i]);
//     }
// }


// elements([10, 20, 30, 40, 50, 60]);


//  7-masala


// function elements(arr) {
//     for (let i = arr.length - 1; i >= 0; i -= 2) {
//         console.log(arr[i]);
//     }
// }


// elements([10, 20, 30, 40, 50, 60]);


// 8-masala

// function elements(arr) {
   
//     for (let i = 0; i < arr.length; i += 2) {
//         console.log(arr[i]);
//     }
   
//     for (let i = 1; i < arr.length; i += 2) {
//         console.log(arr[i]);
//     }
// }


// elements([10, 20, 30, 40, 50, 60]);



// 9-masala

// function elements(arr) {
  
//     for (let i = 1; i < arr.length; i += 2) {
//         console.log(arr[i]);
//     }
 
//     for (let i = arr.length - 2; i >= 0; i -= 2) {
//         console.log(arr[i]);
//     }
// }


// elements([10, 20, 30, 40, 50, 60]);




// 11-masala

// function sm(arr, K, L) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (i < K || i > L) { 
//             sum += arr[i];
//         }
//     }
//     return sum;
// }


// console.log(sm([1, 2, 3, 4, 5], 1, 3)); 


// 12-masala

// function newUchun(arr) {
//     let truthy = [];
//     let falsy = [];

//     for (let item of arr) {
//         if (item) {
//             truthy.push(item);
//         } else {
//             falsy.push(item);
//         }
//     }

//     console.log("Truthy:", truthy);
//     console.log("Falsy:", falsy);
// }

// newUchun([10, false, "", "Abdulaziz", null]);


// 13-masala


// function getOddMin(arr) {
//     let min = arr[0]; 

//     for (let i = 2; i < arr.length; i += 2) {
//         if (arr[i] < min) {
//             min = arr[i];
//         }
//     }

//     return min;
// }

// console.log(getOddMin([7, 3, 5, 1, 2, 9])); 


// 14-masala

// function getEvenMax(arr) {
//     let max = arr[1]; 

//     for (let i = 3; i < arr.length; i += 2) {
//         if (arr[i] > max) {
//             max = arr[i];
//         }
//     }

//     return max;
// }


// console.log(getEvenMax([7, 3, 5, 1, 2, 9])); 


// 15-masala


// function oxiri(arr) {
//     for (let i = arr.length - 2; i > 0; i--) { 
//         if (arr[i] > arr[i - 1] && arr[i] > arr[i + 1]) {
//             return i; 
//         }
//     }
//     return -1;
// }

// console.log(oxiri([1, 3, 2, 5, 4, 6, 1])); 



// 21-masala


// function sm(arr, k) {
//     for (let i = 0; i < arr.length; i++) {
//         arr[i] += k;
//     }
//     return arr;
// }


// console.log(sm([1, 2, 3, 4], 5)); 


// 22-masala

// function sm(arr) {
//     let half = arr.length / 2;
//     return arr.slice(half).concat(arr.slice(0, half));
// }


// console.log(sm([1, 2, 3, 4, 5, 6]));


// 29-masala

// function itemElemtSm(arr) {
//     return arr.filter(item => arr.indexOf(item) === arr.lastIndexOf(item));
// }


// console.log(itemElemtSm([1, 5, 6, 1, 5, 7, 2]));


// 30-masala

// function searchAllElements(arr, k) {
//     return arr.reduce((r, v, i) => {
//         if (v === k) r.push(i);
//         return r;
//     }, []);
// }

// console.log(searchAllElements([1, 5, 3, 5, 7, 5], 5));

