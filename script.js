const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;

let snake = [{ x: 200, y: 200 }];
let food = {
    x: 100,
    y: 100
};

let direction = "RIGHT";
let score = 0;
let gameInterval = null;
let running = false;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
    const keys = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT"
    };

    const newDirection = keys[event.key];

    if (!newDirection) return;

    if (newDirection === "UP" && direction !== "DOWN")
        direction = "UP";
    else if (newDirection === "DOWN" && direction !== "UP")
        direction = "DOWN";
    else if (newDirection === "LEFT" && direction !== "RIGHT")
        direction = "LEFT";
    else if (newDirection === "RIGHT" && direction !== "LEFT")
        direction = "RIGHT";
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ff88" : "#00aa55";
        ctx.fillRect(part.x, part.y, box, box);
    });

    // New snake head
    let head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Wall collision
    if (
        head.x < 0 || head.x >= canvas.width ||
        head.y < 0 || head.y >= canvas.height
    ) {
        return gameOver();
    }

    // Self collision
    const ateFood =
        head.x === food.x && head.y === food.y;

    const body = ateFood ? snake : snake.slice(0, -1);

    if (body.some(part =>
        part.x === head.x && part.y === head.y
    )) {
        return gameOver();
    }

    snake.unshift(head);

    if (ateFood) {
        score++;
        document.getElementById("score").textContent = score;
        createFood();
    } else {
        snake.pop();
    }
}

function createFood() {
    do {
        food.x = Math.floor(Math.random() * 20) * box;
        food.y = Math.floor(Math.random() * 20) * box;
    } while (snake.some(part =>
        part.x === food.x && part.y === food.y
    ));
}

function startGame() {
    if (running) return;

    running = true;
    document.getElementById("message").textContent = "Game Started!";
    gameInterval = setInterval(drawGame, 150);
}

function gameOver() {
    clearInterval(gameInterval);
    running = false;
    document.getElementById("message").textContent =
        "Game Over! Final Score: " + score;
}

function restartGame() {
    clearInterval(gameInterval);

    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;

    document.getElementById("score").textContent = score;
    document.getElementById("message").textContent =
        "Press Start to Play!";

    running = false;
    drawInitial();
}

function drawInitial() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff88";
    ctx.fillRect(200, 200, box, box);

    createFood();

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);
}

drawInitial();
