const FRUITS = ["🍎", "🍌", "🍇", "🍓", "🍉", "🍍", "🍒", "🥝"];

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("score");
const attemptsEl = document.getElementById("attempts");
const pairsEl = document.getElementById("pairs");
const restartBtn = document.getElementById("restart-btn");
const gameOverModal = document.getElementById("game-over-modal");
const finalScoreEl = document.getElementById("final-score");
const finalAttemptsEl = document.getElementById("final-attempts");
const playAgainBtn = document.getElementById("play-again-btn");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 0;
let attempts = 0;
let matchedPairs = 0;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateScoreboard() {
  scoreEl.textContent = score;
  attemptsEl.textContent = attempts;
  pairsEl.textContent = `${matchedPairs} / ${FRUITS.length}`;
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
  attempts += 1;
  lockBoard = true;

  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.fruit === secondCard.dataset.fruit;

  if (isMatch) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matchedPairs += 1;
    score += 100;
    updateScoreboard();
    resetTurn();

    if (matchedPairs === FRUITS.length) {
      setTimeout(showGameOver, 400);
    }
  } else {
    score = Math.max(0, score - 10);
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
  finalScoreEl.textContent = score;
  finalAttemptsEl.textContent = attempts;
  gameOverModal.classList.remove("hidden");
}

function initGame() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  score = 0;
  attempts = 0;
  matchedPairs = 0;

  gameOverModal.classList.add("hidden");
  updateScoreboard();

  boardEl.innerHTML = "";
  const deck = shuffle([...FRUITS, ...FRUITS]);
  deck.forEach((fruit) => {
    boardEl.appendChild(createCard(fruit));
  });
}

restartBtn.addEventListener("click", initGame);
playAgainBtn.addEventListener("click", initGame);

initGame();
