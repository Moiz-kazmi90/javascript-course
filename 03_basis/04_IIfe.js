// Immediately invoked function execute
// ()();
// global scope ke pollution se problem hoti hai kahi bar hame problem hoti hai tu us ke pollution ko hatan se is ta istimal kiya hai
// Immediately Invoked Function Expressions (IIFE)

(function chai() {
  // named IIFE
  console.log(`DB CONNECTED`);
})();

((name) => {
  console.log(`DB CONNECTED TWO ${name}`);
})("hitesh");
((name) => {
  console.log(`DB is connected ${name}`);
})("moiz");
