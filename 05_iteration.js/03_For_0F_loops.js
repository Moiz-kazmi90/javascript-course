const arr = [1, 2, 3, 4, 5];
for (const num of arr) {
  console.log(num);
}
const moiz = "hello moiz";
for (const i of moiz) {
  console.log(`helloo the string is ${i}`);
}
// for of use in arrays and such type object likethis map
// map :- use in object
const map = new Map();
map.set("IN", "india");
map.set("US", "United States");
map.set("PK", "pakistan");
console.log(map);

for (const [key, value] of map) {
  console.log(key, value);
}

// object itterable nahi hai
const myObject = {
  game1: "NFS",
  game2: "Spiderman",
};

// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);

// }
