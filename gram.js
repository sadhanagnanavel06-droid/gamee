let level = 1;
let gridSize = 5;
let playerPos = { x: 0, y: 0 };
let exitPos = {};
let trapPositions = [];

const grid = document.getElementById('grid');
const levelText = document.getElementById('levelText');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');

function createGrid(size) {
  grid.innerHTML = '';
  grid.style.gridTemplateColumns = `repeat(${size}, 40px)`;
  trapPositions = [];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.id = `cell-${x}-${y}`;
      grid.appendChild(cell);
    }
  }

  playerPos = { x: 0, y: 0 };
  exitPos = { x: size - 1, y: size - 1 };

  for (let i = 0; i < size; i++) {
    const tx = Math.floor(Math.random() * size);
    const ty = Math.floor(Math.random() * size);
    if ((tx !== 0 || ty !== 0) && (tx !== exitPos.x || ty !== exitPos.y)) {
      trapPositions.push(`${tx}-${ty}`);
      document.getElementById(`cell-${tx}-${ty}`).classList.add('trap');
    }
  }

  updateGrid();
}

function updateGrid() {
  document.querySelectorAll('.cell').forEach(cell => {
    cell.classList.remove('player', 'exit');
  });

  document.getElementById(`cell-${playerPos.x}-${playerPos.y}`).classList.add('player');
  document.getElementById(`cell-${exitPos.x}-${exitPos.y}`).classList.add('exit');
}

function movePlayer(dx, dy) {
  const newX = playerPos.x + dx;
  const newY = playerPos.y + dy;

  if (newX < 0 || newY < 0 || newX >= gridSize || newY >= gridSize) return;

  playerPos = { x: newX, y: newY };
  const posKey = `${newX}-${newY}`;

  if (trapPositions.includes(posKey)) {
    status.textContent = '💥 You hit a trap! Restarting level...';
    setTimeout(() => createGrid(gridSize), 1000);
    return;
  }

  if (newX === exitPos.x && newY === exitPos.y) {
    level++;
    if (level > 10) {
      status.textContent = '🏆 You escaped all 10 levels!';
      document.removeEventListener('keydown', handleKey);
    } else {
      gridSize++;
      levelText.textContent = `Level ${level}`;
      status.textContent = '✅ Level complete!';
      setTimeout(() => createGrid(gridSize), 1000);
    }
    return;
  }

  updateGrid();
}

function handleKey(e) {
  switch (e.key) {
    case 'ArrowUp': movePlayer(0, -1); break;
    case 'ArrowDown': movePlayer(0, 1); break;
    case 'ArrowLeft': movePlayer(-1, 0); break;
    case 'ArrowRight': movePlayer(1, 0); break;
  }
}

restartBtn.addEventListener('click', () => {
  level = 1;
  gridSize = 5;
  levelText.textContent = `Level ${level}`;
  status.textContent = '';
  createGrid(gridSize);
  document.addEventListener('keydown', handleKey);
});

createGrid(gridSize);
document.addEventListener('keydown', handleKey);
