// console.log(Object.getOwnPropertyDescriptor(Math, "PI"));

const moiz = {
  name: "moizcoder",
  password: 12345,
  email: "moizzxhajdhgwjdh83r78r3",
  ordermoiz: function (params) {
    console.log(`hello ${this.name}`);
  },
};
// console.log(Object.getOwnPropertyDescriptor(moiz, "password"));
for (const [key, values] of Object.entries(moiz)) {
  if (typeof values !== "function") {
    console.log(`${key} is ${values}`);
  }
}
Object.defineProperty(moiz, "password", {
  writable: false,
  enumerable: false,
});
console.log(Object.getOwnPropertyDescriptor(moiz, "password"));
