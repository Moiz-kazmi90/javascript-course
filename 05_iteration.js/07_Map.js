const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const count = numbers.map((i) => {
//   return i + 10;
// });
const count = numbers
  .map((i) => i * 10)
  .map((i) => i + 1)
  .filter((i) => i >= 40);
console.log(count);
