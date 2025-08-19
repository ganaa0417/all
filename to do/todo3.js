const myInput = document.getElementsByClassName("input1")[0];
const myButton = document.getElementsByClassName("add1")[0];
const mydiv = document.getElementById("big-div");

function dib() {
  const yourdiv = document.createElement("div");
  yourdiv.innerHTML = `<input type="checkbox" ; class="check"/> ${myInput.value}  <button class="rem">delete</button>`;
  mydiv.appendChild(yourdiv);

  const removeButton = yourdiv.querySelector(".rem");

  removeButton.addEventListener("click", function () {
    mydiv.removeChild(yourdiv);
  });

  const check1 = yourdiv.querySelector(".check");
  const line = yourdiv.querySelector("big-div");


  
  check1.addEventListener("click", function checkb() {
    if (check1.checked) {
      line.style["input"] = "text-decoration: line-through";
    } else {
      line.style["input"] = "none";
    }
  })



  



  myInput.value = "";
}
myButton.addEventListener("click", dib);







