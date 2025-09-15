// object skeleton
// object.create

// Object Literals

let mysym = Symbol("key1");

let moiz = {
  name: "moiz",
  age: 18,
  heigth: "6 ft",
  [mysym]: "mykey1",
  email: "moizkazmi90@gmail.com",
  "full name": "moiz kazmi",
};
console.log(moiz.age);
console.log(moiz["age"]);
console.log(moiz[mysym]);
console.log(moiz["full name"]);

// change value
moiz.email = "moiz@chatgpt.com";
// Object.freeze(moiz);
console.log(moiz);

moiz.greeting = function () {
  console.log("hello how are you");
};

moiz.greetingtwo = function () {
  console.log(`hello how are you, ${this.name}`);
};
console.log(moiz.greeting());
console.log(moiz.greetingtwo());
