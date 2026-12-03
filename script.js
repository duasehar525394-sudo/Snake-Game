const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const box = 20;

let snake;
let food;
let direction;
let score;
let gameOver;
let gameLoop;

function restartGame() {
  clearInterval(gameLoop);

  snake = [{ x: 200, y: 200 }];
  food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box,
  };

  direction = "RIGHT";
  score = 0;
  gameOver = false;

  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Use arrow keys to play!";

  gameLoop = setInterval(draw, 200);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowUp" && direction !== "DOWN") {
    direction = "UP";
  } else if (event.key === "ArrowDown" && direction !== "UP") {
    direction = "DOWN";
  } else if (event.key === "ArrowLeft" && direction !== "RIGHT") {
    direction = "LEFT";
  } else if (event.key === "ArrowRight" && direction !== "LEFT") {
    direction = "RIGHT";
  }
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw snake
  snake.forEach(function (part, index) {
    ctx.fillStyle = index === 0 ? "#38d9a9" : "#20a879";
    ctx.fillRect(part.x, part.y, box, box);
  });

  // Draw food
  ctx.fillStyle = "#ff4757";
  ctx.fillRect(food.x, food.y, box, box);

  let head = { ...snake[0] };

  if (direction === "UP") head.y -= box;
  if (direction === "DOWN") head.y += box;
  if (direction === "LEFT") head.x -= box;
  if (direction === "RIGHT") head.x += box;

  // Check wall collision
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    endGame();
    return;
  }

  // Check snake collision
  let eating = head.x === food.x && head.y === food.y;

  let body = eating ? snake : snake.slice(0, -1);

  if (body.some((part) => part.x === head.x && part.y === head.y)) {
    endGame();
    return;
  }

  snake.unshift(head);

  // Eat food
  if (eating) {
    score++;
    document.getElementById("score").textContent = score;

    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box,
    };
  } else {
    snake.pop();
  }
}

function endGame() {
  clearInterval(gameLoop);
  gameOver = true;

  document.getElementById("message").textContent =
    "Game Over! Your score: " + score;
}

restartGame();
