let playerName = "";
while (true) {
    playerName = prompt("Введіть ваше ім’я:", "Гравець");
    if (playerName && playerName !== "") break;
}

const container = document.createElement("div");
container.className = "container";
document.body.appendChild(container);

const title = document.createElement("h1");
title.textContent = "Гра: Щаслива трійка!";
container.appendChild(title);

const board = document.createElement("div");
board.className = "board";
container.appendChild(board);

const intro = document.createElement("p");
intro.innerHTML = `Вітаю, <b>${playerName}</b>! Зіграємо до 3 перемог?`;
board.appendChild(intro);

const score = document.createElement("p");
score.className = "score";
board.appendChild(score);

const players = document.createElement("div");
players.className = "players";
board.appendChild(players);

const userCard = document.createElement("div");
userCard.className = "card";
players.appendChild(userCard);

const compCard = document.createElement("div");
compCard.className = "card";
players.appendChild(compCard);

const btn = document.createElement("button");
btn.textContent = "Кинути числа";
board.appendChild(btn);

let userScore = 0;
let compScore = 0;

updateScore();

btn.onclick = () => {
    if (userScore === 3 || compScore === 3) {
        userScore = 0;
        compScore = 0;
        updateScore();
    }

    const userNum = Math.floor(Math.random() * 10) + 1;
    const compNum = Math.floor(Math.random() * 10) + 1;

    userCard.className = "card animate";
    compCard.className = "card animate";

    userCard.innerHTML = `${playerName}<br><b>${userNum}</b>`;
    compCard.innerHTML = `Комп’ютер<br><b>${compNum}</b>`;

    if (userNum > compNum) {
        userScore++;
        userCard.classList.add("win");
        compCard.classList.add("lose");
    } else if (userNum < compNum) {
        compScore++;
        compCard.classList.add("win");
        userCard.classList.add("lose");
    } else {
        userCard.classList.add("draw");
        compCard.classList.add("draw");
    }

    updateScore();

    if (userScore === 3) {
        score.innerHTML += `<br>Вітаємо, ${playerName}! Ви отрималу славетну перемогу!`;
    } else if (compScore === 3) {
        score.innerHTML += `<br> Супротивник отримав перемогу(`;
    }
};

function updateScore() {
    score.textContent = `Рахунок: ${userScore} – ${compScore}`;
}