const fruit = document.getElementById('fruit');
const startButton = document.getElementById('start-game');
const scoreLabel = document.getElementById('score');
const timerLabel = document.getElementById('timer');
const messageLabel = document.getElementById('game-message');
const gameField = document.getElementById('game-field');

let score = 0;
let timeLeft = 30;
let gameInterval = null;
let isPlaying = false;

function randomPosition() {
  const fieldRect = gameField.getBoundingClientRect();
  const size = 70;
  const x = Math.random() * (fieldRect.width - size);
  const y = Math.random() * (fieldRect.height - size);
  return { x, y };
}

function updateFruitPosition() {
  const position = randomPosition();
  fruit.style.left = `${position.x}px`;
  fruit.style.top = `${position.y}px`;
}

function updateUI() {
  scoreLabel.textContent = score;
  timerLabel.textContent = timeLeft;
}

function endGame() {
  isPlaying = false;
  clearInterval(gameInterval);
  fruit.disabled = true;
  startButton.textContent = 'Reiniciar Jogo';
  messageLabel.textContent = `Fim de jogo! Você colheu ${score} melância(s).`;
}

function tick() {
  if (!isPlaying) return;
  timeLeft -= 1;
  updateUI();

  if (timeLeft <= 0) {
    endGame();
  }
}

function startGame() {
  score = 0;
  timeLeft = 30;
  fruit.disabled = false;
  startButton.textContent = 'Reiniciar Jogo';
  messageLabel.textContent = 'Clique na melância para marcar pontos!';
  updateUI();
  updateFruitPosition();
  isPlaying = true;

  clearInterval(gameInterval);
  gameInterval = setInterval(tick, 1000);
}

function handleFruitClick() {
  if (!isPlaying) return;
  score += 1;
  timeLeft += 1;
  updateFruitPosition();
  updateUI();
  messageLabel.textContent = 'Boa! Continue colhendo!';
}

startButton.addEventListener('click', startGame);
fruit.addEventListener('click', handleFruitClick);

window.addEventListener('load', () => {
  fruit.disabled = true;
  updateUI();
  updateFruitPosition();
});
