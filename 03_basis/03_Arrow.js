const card = {
  username: "moiz",
  price: 999,
  welcomemessage: function () {
    console.log(` ${this.username} , welcome to our website`);
    // this use for context
    // console.log(this)
  },
};
card.welcomemessage();
card.username = "sami";
card.welcomemessage();
// console.log(this)
// {} empty ata hai node me
// browser me window ata hai global object

// this ki value hogi
// function moiz(params) {
//   console.log(this);
// }

// undefined aye ga
// function moiz(params) {
//     const username = "sam";
//     console.log(this.username);
//   };
// undefined
// const moiz = function (params) {
//   const username = "sam";
//   console.log(this.username);
// };

// arrow function me this {} aye ga
const moiz = () => {
  console.log(this);
};

moiz();
// explicit return hai
// const addtwonum = (num1, num2) => {
//   return num1 + num2;
// };

// implicit functionm
// const addtwonum = (num1, num2) => num1 + num2;
// const addtwonum = (num1, num2) => num1 + num2;
const addtwonum = (num1, num2) => ({
  username: "moiz",
});

console.log(addtwonum(5, 6));
