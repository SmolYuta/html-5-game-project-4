let boardState = []; // Start with an empty array
function renderBoard() {
  gameBoard.innerHTML = "";
}

startGame();

for (let row = 0; row < boardState.length; row++) {
  for (let col = 0; col < boardState[row].length; col++) {
    console.log("Row:", row, "Col:", col, "State:", boardState[row][col]);
  }
}

let cell = document.createElement('div');
cell.classList.add('cell');
if (state === 1) {
  cell.classList.add('light-on');
  cell.textContent = '💡';
} else {
  cell.classList.add('light-off');
  cell.textContent = '';
}
cell.dataset.row = rowIndex;
cell.dataset.col = colIndex;
gameBoard.appendChild(cell);

function handleCellClick(event) {
  const row = parseInt(event.target.dataset.row);
  const col = parseInt(event.target.dataset.col);
  console.log("Row:", row, "Col:", col); // For testing!
}

cell.addEventListener('click', handleCellClick);
board.appendChild(cell);

// Game Constants
const GRID_SIZE = 5;

// Toggles a cell and its neighbors in the state array
function toggleLights(row, col) {
    const deltas = [[0, 0], [0, 1], [0, -1], [1, 0], [-1, 0]]; // self, right, left, down, up
    deltas.forEach(([dr, dc]) => {
        const newRow = row + dr;
        const newCol = col + dc;
        if (newRow >= 0 && newRow < GRID_SIZE && newCol >= 0 && newCol < GRID_SIZE) {
            boardState[newRow][newCol] = 1 - boardState[newRow][newCol]; // Flip 0 to 1 or 1 to 0
        }
    });
}

   let moves = 0;
    moves++;
    document.getElementById('movesCount').textContent = moves;

 function checkWinCondition() {
  const isWin = boardState.every(row => row.every(cell => cell === 0));
  if (isWin) {
    alert("🎉 You win! All the lights are off! 🕹️");
  }
}

checkWinCondition();

let switchSound = new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/5fb2a68817.mp3');
let winSound = new Audio('https://kidocode-asset.s3-ap-southeast-1.amazonaws.com/hoc/assets/courses/0a2f8d2b31.mp3');

switchSound.play(); // When a cell is clicked
winSound.play();    // When the player wins

function startGame() {
    moves = 0; // Clear the moves value
    updateMovesDisplay(); // Update the moves display
function createBoard() {
    // Create a solved board (all zeros)
    let board = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0));

    // Simulate a number of random presses to create the puzzle
    const presses = Math.floor(Math.random() * 10) + 5; // 5 to 14 presses
    for (let i = 0; i < presses; i++) {
        const randomRow = Math.floor(Math.random() * GRID_SIZE);
        const randomCol = Math.floor(Math.random() * GRID_SIZE);
        // Use a temporary board for toggling to avoid modifying the one we are iterating over
        const tempBoardState = board.map(row => [...row]);
        boardState = tempBoardState; // Temporarily set global state for toggleLights
        toggleLights(randomRow, randomCol);
        board = boardState;
    }
    boardState = board;
}
    renderBoard(); // Show the board
}

let time = 0;
let timer = null;

function stopTimer() {
  clearInterval(timer);
}

function startTimer() {
  stopTimer();
  timer = setInterval(function() {
    time++;
    document.getElementById("timer").textContent = time;
  }, 1000);
}

document.getElementById('movesResult').textContent = moves;
document.getElementById('timeResult').textContent = time;
document.getElementById('winModal').style.display = 'block';
document.getElementById('winModal').style.display = 'none';

<button id="playAgainBtn">Play Again</button>
document.getElementById('playAgainBtn').addEventListener('click', startGame);

document.getElementById('hintBtn').onclick = function() {
    document.querySelector('.hint-modal').classList.add('show');
};

document.querySelector('.close-btn').addEventListener('click', function() {
    document.querySelector('.hint-modal').classList.remove('show');
});