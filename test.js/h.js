const hello = document.querySelector(".hello")
const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

for (let i = 0; i < alphabets.length; i++) {
  const button = document.createElement("button");
  button.innerHTML = alphabets[i];
  button.classList.add("alphabet-button");
  button.id = i.toString();
  alphabetContainer.appendChild(button);
}
