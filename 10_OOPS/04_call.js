function setusername(username) {
  this.username = username;
  console.log("called");
}

function callusername(username, email, password) {
  setusername.call(this, username);

  this.email = email;
  this.password = password;
}
const moiz = new callusername("moiz", "moizsddf", 1234);
console.log(moiz);
