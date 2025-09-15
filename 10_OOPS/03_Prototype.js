// let myName = "hitesh     "
// let mychannel = "chai     "

// console.log(myName.trueLength);

let myHeros = ["thor", "spiderman"];

let heropower = {
  thor: "hammer",
  spiderman: "sling",

  getallheroes: function () {
    console.log(`this is ${this.spiderman}`);
  },
};
Object.prototype.moiz = function (params) {
  console.log("the moiz is present");
};

Array.prototype.heymoiz = function () {
  console.log(`Hitesh says hello`);
};

// heroPower.moiz()
// myHeros.moiz()
// myHeros.heymoiz()
// heroPower.heymoiz()

// inheritance

const User = {
  name: "chai",
  email: "chai@google.com",
};

const Teacher = {
  makeVideo: true,
};

const TeachingSupport = {
  isAvailable: false,
};

const TASupport = {
  makeAssignment: "JS assignment",
  fullTime: true,
  __proto__: TeachingSupport,
};

Teacher.__proto__ = User;

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher);

let anotherUsername = "ChaiAurCode     ";

String.prototype.trueLength = function () {
  console.log(`${this}`);
  console.log(`True length is: ${this.trim().length}`);
};

anotherUsername.trueLength();
"hitesh".trueLength();
"iceTea".trueLength();
