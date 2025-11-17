let symbols = ['🪐', '🚀', '🌌', '👽', '☄️', '🌠'];

let attempts = 0;
let win = false;

let playerName;
do {
  playerName = prompt("Введіть своє ім'я:");
} while (!playerName || playerName.trim() === "");

document.getElementById("greeting").innerHTML = `Привіт, ${playerName}! Готовий до польоту?`;
document.getElementById("score").innerHTML = "Спроба 0 з 3";

const reels = [
  document.getElementById("r1"),
  document.getElementById("r2"),
  document.getElementById("r3")
];

document.getElementById("spinBtn").onclick = () => play();

function play() {
  if (attempts >= 3 || win) {
    attempts = 0;
    win = false;
    document.getElementById("score").innerHTML = "Спроба 0 з 3";
  }

  attempts++;
  document.getElementById("score").innerHTML = `Спроба ${attempts} з 3`;

  let result = [];

  reels.forEach((reel, index) => {
    reel.classList.remove("win");
    reel.classList.add("spin");

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * symbols.length);
      reel.textContent = symbols[randomIndex];
      reel.classList.remove("spin");
      result[index] = symbols[randomIndex];

      if (index === 2) checkWin(result);
    }, index * 300 + 400);
  });
}

function checkWin(result) {
  if (result[0] === result[1] && result[1] === result[2]) {
    win = true;
    reels.forEach(r => r.classList.add("win"));
    document.getElementById("score").innerHTML += "<br>Ви перемогли!";
  } else if (attempts === 3 && !win) {
    document.getElementById("score").innerHTML += "<br>Спробуйте ще!";
  }
}