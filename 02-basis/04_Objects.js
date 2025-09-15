// skeleton hai
// const fool = new Object()

let fool = {};
fool.user = "moiz";
fool.email = "moiz@gmail.com";
fool.islogggedIn = "false";
// console.log(fool);

const moiz = {
  email: "moia12345gmail.com",
  userNmae: {
    Nmae: {
      fullNmae: "moiz",
      lastNmae: "Kazmi",
    },
  },
};
console.log(moiz.userNmae.Nmae.fullNmae);

// merge two objects
// let obj1 = { 1: "a", 2: "b" };
// let obj2 = { 3: "c", 4: "d" };

// let obj3 = Object.assign({}, obj1, obj2);
// console.log(obj3);

// merge objects by using spread operator
// second method
let obj1 = { 1: "a", 2: "b" };
let obj2 = { 3: "c", 4: "d" };
let obj3 = { ...obj1, ...obj2 };
console.log(obj3);

const User = [
  {
    name: "moiz",
  },
  {
    name: "ali",
  },
  {
    name: "maloom nahi",
  },
];
console.log(User[1].name);

console.log(fool);
console.log(Object.keys(fool));
console.log(Object.values(fool));
console.log(fool.hasOwnProperty("email"));

const course = {
  coursename: "js in hindi",
  price: "999",
  courseInstructor: "Moiz",
};

// course.courseInstructor

const { courseInstructor: instructor } = course;

// console.log(courseInstructor);
console.log(instructor);

// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

[{}, {}, {}];
