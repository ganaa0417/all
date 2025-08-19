const add = document.getElementById("add");
const input1 = document.getElementById("input");
const addiv = document.getElementById("div");

function create() {
  const div1 = document.createElement("div");
  div1.innerHTML = `${input1.value} <button>increase</button> <button>remove</button>`;
  addiv.appendChild(div1);
  
}
add.addEventListener("click", create);
