// random color generator
const setbgcolor = function () {
  let hex = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
};
let setintervalId;
const startchangingcolor = function () {
  if (!setintervalId) {
    setintervalId = setInterval(changebgcolor, 1000);
  }

  function changebgcolor() {
    document.body.style.backgroundColor = setbgcolor();
  }
};
const stopchangingcolor = function () {
  clearInterval(setintervalId);
  setintervalId = null;
};
document.querySelector("#start").addEventListener("click", startchangingcolor);
document.querySelector("#stop").addEventListener("click", stopchangingcolor);
