const mySelect = document.getElementById("select");
const myInput1 = document.getElementById("input1");
const myInput2 = document.getElementById("input2");
const myButton = document.getElementById("button");

function calculator() {
  let result;
  const value1 = Number(myInput1.value);
  const value2 = Number(myInput2.value);

  if (select.value === "+") {
    result = value1 + value2;
  } else if (select.value === "-") {
    result = value1 - value2;
  } else if (select.value === "*") {
    result = value1 * value2;
  } else if (select.value === "/") {
    result = value1 / value2;
  }

  const NewDiv = document.createElement("div");
  NewDiv.innerText = result;
  document.body.appendChild(NewDiv);
}
myButton.addEventListener("click", calculator);
