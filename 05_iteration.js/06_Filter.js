// foreach return value nahi karta
// filter condition check kar sakhte hai
const coding = ["js", "phyton", "java"];
// const hello = coding.forEach((item) => {
//   //   console.log(item);
//   return item;
// });
// console.log(hello);

// filter
const array = [1, 2, 3, 4, 5, 6, 7];
// const arr = array.filter((num) => {
//   return num > 3;
// });
const arr = [];
array.forEach((num) => {
  if (num > 4) {
    arr.push(num);
  }
});
console.log(arr);

const books = [
  { title: "Book One", genre: "Fiction", publish: 1981, edition: 2004 },
  { title: "Book Two", genre: "Non-Fiction", publish: 1992, edition: 2008 },
  { title: "Book Three", genre: "History", publish: 1999, edition: 2007 },
  { title: "Book Four", genre: "Non-Fiction", publish: 1989, edition: 2010 },
  { title: "Book Five", genre: "Science", publish: 2009, edition: 2014 },
  { title: "Book Six", genre: "Fiction", publish: 1987, edition: 2010 },
  { title: "Book Seven", genre: "History", publish: 1986, edition: 1996 },
  { title: "Book Eight", genre: "Science", publish: 2011, edition: 2016 },
  { title: "Book Nine", genre: "Non-Fiction", publish: 1981, edition: 1989 },
];
let username = books.filter((bk) => {
  return bk.genre === "History";
});
username = books.filter((bk) => {
  return bk.publish >= 1990 && bk.genre === "History";
});
console.log(username);
