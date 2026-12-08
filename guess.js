const form = document.getElementById("guess-form");
const input = document.getElementById("guess");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const newGameButton = document.getElementById("new-game");

let secretNumber;
let attempts;
let gameOver;

function startNewGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  gameOver = false;
  input.disabled = false;
  form.querySelector("button").disabled = false;
  input.value = "";
  message.textContent = "Enter a number from 1 to 100.";
  attemptsText.textContent = "";
  input.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (gameOver) return;

  const guess = Number(input.value);

  if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
    message.textContent = "Please enter a whole number from 1 to 100.";
    return;
  }

  attempts += 1;
  attemptsText.textContent = `Guesses: ${attempts}`;

  if (guess < secretNumber) {
    message.textContent = "Too low! Try a higher number.";
  } else if (guess > secretNumber) {
    message.textContent = "Too high! Try a lower number.";
  } else {
    message.textContent = `Correct! You guessed it in ${attempts} ${attempts === 1 ? "guess" : "guesses"}!`;
    gameOver = true;
    input.disabled = true;
    form.querySelector("button").disabled = true;
  }
});

newGameButton.addEventListener("click", startNewGame);

startNewGame();
