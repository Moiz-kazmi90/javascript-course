const PromiseOne = new Promise(function (resolve, reject) {
  setTimeout(function (params) {
    console.log("Promise is done");
    resolve();
  }, 1000);
});
PromiseOne.then(function (params) {
  console.log("promise consumer");
});
// another method

new Promise(function (resolve, reject) {
  setTimeout(() => {
    console.log("async is complete");
    resolve();
  }, 1000);
}).then(() => {
  console.log("promise complete");
});
// data consumer in promises
const thirdPromises = new Promise(function (resolve, reject) {
  setTimeout(() => {}, 1000);
  resolve({ name: "moiz", email: "moizkazmi90" });
});
thirdPromises.then(function (user) {
  console.log(user);
});

// promise four error:-
const promiseFour = new Promise(function (resolve, reject) {
  setTimeout(() => {
    let error = false;
    if (!error) {
      resolve({ name: "moizmoiz", password: "1234" });
    } else {
      reject("Error : went something take wrong");
    }
  }, 1000);
});
promiseFour
  .then((users) => {
    console.log(users);
    return users.name;
  })
  .then((username) => {
    console.log(username);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("the error is resolved or reject");
  });

// promises five async await
const promiseFive = new Promise(function (resolve, reject) {
  setTimeout(() => {
    let error = true;
    if (!error) {
      resolve({ name: "java", password: "1234" });
    } else {
      reject("Error : java something take wrong");
    }
  }, 1000);
});
async function consumerasync() {
  try {
    const promice = await promiseFive;
    console.log(promice);
  } catch (error) {
    console.log(error);
  }
}
consumerasync();
// fetch api :-
async function getalluser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
// getalluser();

// fetch.then
fetch("https://api.github.com/users/hiteshchoudhary")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch(() => {
    console.log("error", error);
  });
