// ES6 ke bad implement hua hai
class user {
  constructor(username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
  }

  encryptpassword() {
    return `${this.password}abc`;
  }
  changeusername() {
    return `${this.username.toUpperCase()}`;
  }
}
const moiz = new user("kazmi", "kazmi123345", 123345);
console.log(moiz.encryptpassword());
console.log(moiz.changeusername());

// behind the scene:-
function User(username, email, password) {
  this.username = username;
  this.email = email;
  this.password = password;
}

User.prototype.encryptPassword = function () {
  return `${this.password}abc`;
};
User.prototype.changeUsername = function () {
  return `${this.username.toUpperCase()}`;
};

const tea = new User("tea", "tea@gmail.com", "123");

console.log(tea.encryptPassword());
console.log(tea.changeUsername());
