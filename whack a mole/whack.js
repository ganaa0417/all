const holeContainer = document.getElementById("holeContainer");
const button = document.querySelector(".start");
const playerScore = document.querySelector(".score");
let perHoleId = null;
let time = 30
let gameInterval = null;
let timeinterval = null;
const restart = document.querySelector(".score")
function setGame() {
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement("div");
    hole.classList.add("hole");
    hole.id = i.toString();
    holeContainer.appendChild(hole);

    const mole = document.createElement("div");

    hole.appendChild(mole);
    mole.classList.add("mole");
    mole.style.display = "none";

    mole.addEventListener("click", function () {
      playerScore.innerText = Number(playerScore.innerText) + 1;
      
    });
  }
}

function hello() {
 
  if (perHoleId !== null) {
    const mole34 = document.getElementById(perHoleId).querySelector(".mole");
    mole34.style.display = "none";
  }
  const randomNumber = Math.floor(Math.random() * 9);
  const currentHole = document
    .getElementById(randomNumber.toString())
    .querySelector(".mole");
  currentHole.style.display = "block";
  perHoleId = randomNumber;
}


button.addEventListener("click", function () {
  gameInterval = setInterval(hello, 1000);
  timeinterval = setInterval(time1, 1000);
});


function time1() {
  const playerTime = document.querySelector(".time");
playerTime.innerHTML = Number(playerTime.innerHTML) - 1;
if ( Number(playerTime.innerHTML) <= 0) {
  console.log(Number(playerTime.innerHTML))
  clearInterval(gameInterval);
  clearInterval(timeinterval);

}
};

restart.addEventListener("click", function () {
  clearInterval(gameInterval);
  clearInterval(timeinterval);
   gameInterval = 0;
   timeinterval = 30;
})


window.onload = setGame;
