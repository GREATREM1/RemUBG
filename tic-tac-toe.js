const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function checkWinner() {
  return winningLines.some(([a, b, c]) =>
    board[a] !== "" && board[a] === board[b] && board[a] === board[c]
  );
}

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (gameOver || board[index] !== "") return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.disabled = true;

    if (checkWinner()) {
      statusText.textContent = `${currentPlayer} wins!`;
      gameOver = true;
    } else if (board.every((square) => square !== "")) {
      statusText.textContent = "It's a draw!";
      gameOver = true;
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusText.textContent = `${currentPlayer}'s turn`;
    }
  });
});

restartButton.addEventListener("click", () => {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "X's turn";

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
  });
});
