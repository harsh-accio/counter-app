let value = 1;
const score = document.querySelector(".score");
score.innerHTML = `${value}`;

const error_msg = document.querySelector(".error-message");
const btn3 = document.querySelector("#btn3"); // select once
const btn1 = document.querySelector("#btn1");

document.getElementById("btn1").addEventListener("click", () => {
  value = value - 1;
  if (value == 0) {
    error_msg.style.display = "block";
    score.innerHTML = `${value}`;
    btn3.style.display = "none";
    btn1.disabled = true;
    btn1. // show error
    return; // stop here
  }

  score.innerHTML = `${value}`;
});

document.getElementById("btn2").addEventListener("click", () => {
  value = value + 1;
  score.innerHTML = `${value}`;
  error_msg.style.display = "none";
  btn1.disabled = false;
  btn3.style.display = "block"; // hide error when increasing
});

document.getElementById("btn3").addEventListener("click", () => {
  value = 0;
  score.innerHTML = `${value}`;
  error_msg.style.display = "block";
  btn1.disabled = false; // show error if reset to 0
});
