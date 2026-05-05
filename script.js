const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const statusElement = document.getElementById('status');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 8, y: 8 }];
let velocity = { x: 0, y: 0 };
let food = { x: 12, y: 6 };
let score = 0;
let gameOver = false;
let nextDirection = { x: 0, y: 0 };

function resetGame() {
  snake = [{ x: 8, y: 8 }];
  velocity = { x: 0, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  gameOver = false;
  placeFood();
  updateScore();
  statusElement.textContent = '';
}

function placeFood() {
  let valid = false;
  while (!valid) {
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);
    valid = !snake.some(segment => segment.x === food.x && segment.y === food.y);
  }
}

function updateScore() {
  scoreElement.textContent = score;
}

function draw() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ff5252';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? '#4caf50' : '#84d96d';
    ctx.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize - 1, gridSize - 1);
  }
}

function moveSnake() {
  velocity = nextDirection;
  const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };

  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    gameOver = true;
    return;
  }

  if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    gameOver = true;
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    updateScore();
    placeFood();
  } else {
    snake.pop();
  }
}

function gameLoop() {
  if (gameOver) {
    statusElement.innerHTML = '<span>Game Over — press Enter to restart</span>';
    return;
  }

  moveSnake();
  draw();
  setTimeout(gameLoop, 120);
}

window.addEventListener('keydown', event => {
  if (gameOver && event.key === 'Enter') {
    resetGame();
    gameLoop();
    return;
  }

  if (event.key === 'ArrowUp' && velocity.y !== 1) {
    nextDirection = { x: 0, y: -1 };
  }
  if (event.key === 'ArrowDown' && velocity.y !== -1) {
    nextDirection = { x: 0, y: 1 };
  }
  if (event.key === 'ArrowLeft' && velocity.x !== 1) {
    nextDirection = { x: -1, y: 0 };
  }
  if (event.key === 'ArrowRight' && velocity.x !== -1) {
    nextDirection = { x: 1, y: 0 };
  }
});

resetGame();
gameLoop();
