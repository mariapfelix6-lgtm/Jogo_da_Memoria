const ALL_FRUITS = [
  "🍎", "🍌", "🍇", "🍓", "🍉",
  "🍍", "🍒", "🥝", "🍑", "🍐",
  "🍊", "🥭", "🍋", "🥥", "🫐",
  "🍈", "🍏", "🍅", "🥑", "🍆",
  "🥕", "🌽", "🌶️", "🫑", "🫒"
];

const loginScreenEl = document.getElementById("login-screen");
const loginFormEl = document.getElementById("login-form");
const modeSelect = document.getElementById("mode-select");
const p1NameInput = document.getElementById("p1-name-input");
const p2InputGroup = document.getElementById("p2-input-group");
const p2NameInput = document.getElementById("p2-name-input");
const pairsSelect = document.getElementById("pairs-select");
const gameLayoutEl = document.getElementById("game-layout");

const boardEl = document.getElementById("board");
const p1BoxEl = document.getElementById("p1-box");
const p2BoxEl = document.getElementById("p2-box");
const p1LabelEl = document.getElementById("p1-label");
const p2LabelEl = document.getElementById("p2-label");
const p1ScoreEl = document.getElementById("p1-score");
const p2ScoreEl = document.getElementById("p2-score");
const pairsEl = document.getElementById("pairs");
const restartBtn = document.getElementById("restart-btn");
const changeNamesBtn = document.getElementById("change-names-btn");
const gameOverModal = document.getElementById("game-over-modal");
const winnerTextEl = document.getElementById("winner-text");
const finalP1NameEl = document.getElementById("final-p1-name");
const finalP2RowEl = document.getElementById("final-p2-row");
const finalP2NameEl = document.getElementById("final-p2-name");
const finalP1ScoreEl = document.getElementById("final-p1-score");
const finalP2ScoreEl = document.getElementById("final-p2-score");
const playAgainBtn = document.getElementById("play-again-btn");
const historyListEl = document.getElementById("history-list");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let gameMode = "duo";
let currentPlayer = 1;
let playerNames = { 1: "Jogador 1", 2: "Jogador 2" };
let scores = { 1: 0, 2: 0 };
let selectedPairs = 8;
let matchedPairs = 0;
let gamesPlayed = 0;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateScoreboard() {
  p1ScoreEl.textContent = scores[1];
  p2ScoreEl.textContent = scores[2];
  pairsEl.textContent = `${matchedPairs} / ${selectedPairs}`;
  p2BoxEl.classList.toggle("hidden", gameMode === "solo");
  p1BoxEl.classList.toggle("active", currentPlayer === 1);
  p2BoxEl.classList.toggle("active", gameMode === "duo" && currentPlayer === 2);
}

function createCard(fruit) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.fruit = fruit;

  const front = document.createElement("div");
  front.classList.add("card-face", "card-front");

  const back = document.createElement("div");
  back.classList.add("card-face", "card-back");
  back.textContent = fruit;

  card.appendChild(front);
  card.appendChild(back);
  card.addEventListener("click", () => handleCardClick(card));

  return card;
}

function handleCardClick(card) {
  if (lockBoard) return;
  if (card === firstCard || card.classList.contains("matched")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  lockBoard = true;

  checkMatch();
}

function addScoreHistoryEntry(winnerLabel, p1, p2) {
  gamesPlayed += 1;
  const item = document.createElement("li");
  item.classList.add("history-item");

  const label = document.createElement("span");
  label.textContent = `Partida #${gamesPlayed} (${winnerLabel})`;

  const result = document.createElement("strong");
  result.textContent = p2 === null ? `${p1} pts` : `${p1} x ${p2}`;

  item.appendChild(label);
  item.appendChild(result);
  historyListEl.prepend(item);
}

function checkMatch() {
  const isMatch = firstCard.dataset.fruit === secondCard.dataset.fruit;

  if (isMatch) {
    matchedPairs += 1;
    scores[currentPlayer] += 100;
    updateScoreboard();

    setTimeout(() => {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      resetTurn();

      if (matchedPairs === selectedPairs) {
        setTimeout(showGameOver, 400);
      }
    }, 2000);
  } else {
    if (gameMode === "duo") {
      currentPlayer = currentPlayer === 1 ? 2 : 1;
    }
    updateScoreboard();

    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function showGameOver() {
  finalP1NameEl.textContent = playerNames[1];
  finalP1ScoreEl.textContent = scores[1];

  if (gameMode === "solo") {
    winnerTextEl.textContent = `${playerNames[1]} completou o jogo!`;
    finalP2RowEl.classList.add("hidden");
    addScoreHistoryEntry(playerNames[1], scores[1], null);
  } else {
    let winnerMessage = "Empate!";
    let winnerShort = "Empate";
    if (scores[1] > scores[2]) {
      winnerMessage = `${playerNames[1]} venceu!`;
      winnerShort = `${playerNames[1]} venceu`;
    } else if (scores[2] > scores[1]) {
      winnerMessage = `${playerNames[2]} venceu!`;
      winnerShort = `${playerNames[2]} venceu`;
    }

    winnerTextEl.textContent = winnerMessage;
    finalP2RowEl.classList.remove("hidden");
    finalP2NameEl.textContent = playerNames[2];
    finalP2ScoreEl.textContent = scores[2];
    addScoreHistoryEntry(winnerShort, scores[1], scores[2]);
  }

  gameOverModal.classList.remove("hidden");
}

function getBoardColumnClass(pairCount) {
  if (pairCount <= 8) return "cols-4";
  if (pairCount <= 10) return "cols-5";
  if (pairCount <= 15) return "cols-6";
  if (pairCount <= 20) return "cols-8";
  return "cols-10";
}

function initGame() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  currentPlayer = 1;
  scores = { 1: 0, 2: 0 };
  matchedPairs = 0;

  gameOverModal.classList.add("hidden");
  updateScoreboard();

  boardEl.className = `board ${getBoardColumnClass(selectedPairs)}`;
  boardEl.innerHTML = "";
  const activeFruits = ALL_FRUITS.slice(0, selectedPairs);
  const deck = shuffle([...activeFruits, ...activeFruits]);
  deck.forEach((fruit) => {
    boardEl.appendChild(createCard(fruit));
  });
}

modeSelect.addEventListener("change", () => {
  const isSolo = modeSelect.value === "solo";
  p2InputGroup.classList.toggle("hidden", isSolo);
  p2NameInput.required = !isSolo;
});

loginFormEl.addEventListener("submit", (event) => {
  event.preventDefault();
  gameMode = modeSelect.value;
  playerNames[1] = p1NameInput.value.trim() || "Jogador 1";
  playerNames[2] = p2NameInput.value.trim() || "Jogador 2";
  selectedPairs = Number(pairsSelect.value) || 8;
  p1LabelEl.textContent = playerNames[1];
  p2LabelEl.textContent = playerNames[2];

  loginScreenEl.classList.add("hidden");
  gameLayoutEl.classList.remove("hidden");
  initGame();
});

restartBtn.addEventListener("click", initGame);
changeNamesBtn.addEventListener("click", () => {
  gameOverModal.classList.add("hidden");
  gameLayoutEl.classList.add("hidden");
  loginScreenEl.classList.remove("hidden");
});
playAgainBtn.addEventListener("click", initGame);
