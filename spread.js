 //spread opretor
//  const spread = [1,2,3,4,5,6,7,8,8];
//     const spread2 = [...spread, 9, 10, 11, 12];
//  //console.log(Math.max(...spread2)); // 12
//  console.log(Math.min(...spread2)); // 1

const number1 =[1,2,3,4,5];
const number2 =[6,7,8,9,10];
const number3 = [...number1, ...number2];
console.log(Math.min(...number3)); // [1, 2, 3, 4,
 console.log(Math.max(...number3)); // [6, 7, 8, 9, 10]
console.log(Math.min(...number1)); // 1