class User {
  constructor(username) {
    this.username = username;
  }
  logMe() {
    console.log(`username is ${this.username}`);
  }
}

class Teacher extends User {
  constructor(username, email, password) {
    super(username);
    this.email = email;
    this.password = password;
  }
  addcourse() {
    console.log(` A new course is registered by ${this.username}`);
  }
}
const moiz = new Teacher("moiz", "moizasdd", 123445);
moiz.addcourse();
moiz.logMe();

const moizist = new User("moiz", "moizasdd", 123445);
moizist.logMe();
console.log(moiz instanceof User);
