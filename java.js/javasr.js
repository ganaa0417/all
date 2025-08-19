const myInput = document.getElementById("input")
const button = document.getElementById("hello")

function addElement() {
    const NewDiv = document.createElement("div");
    NewDiv.innerText = myInput.value
    document.body.appendChild(NewDiv)
    myInput.value = "";
}






