const cells = document.querySelectorAll('.cell');
const info = document.getElementById('info');
const restartBtn = document.getElementById('restart');
const toggleBtn = document.getElementById('toggleMode');

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let vsComputer = false;

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Game initialization
function initGame() {
  cells.forEach(cell => cell.addEventListener('click', handleClick));
  restartBtn.addEventListener('click', resetGame);
  toggleBtn.addEventListener('click', switchMode);
  updateStatus();
}

// Handle user click
function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] !== '' || gameOver) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken');

  if (checkWin()) {
    endGame(`${currentPlayer} Wins! 🎉`);
    highlightWin(checkWin());
    return;
  }

  if (board.every(cell => cell !== '')) {
    endGame("It's a Draw! 😐");
    return;
  }

  switchPlayer();

  if (vsComputer && currentPlayer === 'O') {
    setTimeout(computerMove, 600);
  }
}

// Switch between players
function switchPlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

// Update status text
function updateStatus() {
  info.textContent = gameOver ? info.textContent : `Player ${currentPlayer}'s turn`;
}

// Check if someone won
function checkWin() {
  for (let pattern of winPatterns) {
    const [a,b,c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return pattern;
    }
  }
  return null;
}

// Highlight winning cells
function highlightWin(pattern) {
  pattern.forEach(i => cells[i].classList.add('win'));
}

// Handle game over
function endGame(message) {
  info.textContent = message;
  gameOver = true;
}

// Reset the game
function resetGame() {
  board.fill('');
  currentPlayer = 'X';
  gameOver = false;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('taken', 'win');
  });
  updateStatus();
}

// Switch mode (Player vs Player / vs Computer)
function switchMode() {
  vsComputer = !vsComputer;
  toggleBtn.textContent = vsComputer ? 'Play vs Player' : 'Play vs Computer';
  resetGame();
}

// Computer move (random available cell)
function computerMove() {
  let emptyCells = board.map((val, idx) => val === '' ? idx : null).filter(v => v !== null);
  let choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  board[choice] = currentPlayer;
  cells[choice].textContent = currentPlayer;
  cells[choice].classList.add('taken');

  if (checkWin()) {
    endGame(`Computer (${currentPlayer}) Wins! 🤖`);
    highlightWin(checkWin());
  } else if (board.every(cell => cell !== '')) {
    endGame("It's a Draw! 😐");
  } else {
    switchPlayer();
  }
}

initGame();
