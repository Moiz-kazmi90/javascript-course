const Marvel_heroes = ["superman", "spiderman"];
const villians = ["joker", "chintu"];

// concat method is use to merge two array
console.log(Marvel_heroes.concat(villians));

// spread operator ...
const all_heroes = [...Marvel_heroes, ...villians];
console.log(all_heroes);

const array = [1, 2, 3, [4, 5, 6], 67, [7, 8, 9, [10, 11, 12]]];
console.log(array.flat(Infinity));
// isArray is used to check array or not
console.log(Array.isArray("moiz"));
// Array.from convert anythinh into Array
console.log(Array.from("moiz"));
console.log(Array.from({ name: "moiz" }));

let score1 = 300;
let score2 = 600;
let score3 = 900;

console.log(Array.of(score1, score2, score3));
