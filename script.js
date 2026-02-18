// --- Game Constants ---
const GRID_SIZE = 40;
const TOTAL_PIXELS = GRID_SIZE * GRID_SIZE;

// --- Game State ---
let score = 0;
let snake = [];
let foodPosition = 0;
let currentDirection = 'RIGHT';
let nextDirection = 'RIGHT'; // Queue to prevent rapid double-turns
let gameInterval;
const gameSpeed = 100; // 100ms per move

// --- DOM Elements ---
const gameContainer = document.getElementById("gameContainer");
const scoreDisplay = document.getElementById("pointsEarned");

// --- Initialization ---
function createBoard() {
    gameContainer.innerHTML = '';
    for (let i = 0; i < TOTAL_PIXELS; i++) {
        const pixel = document.createElement("div");
        pixel.classList.add("gameBoardPixel");
        pixel.id = `pixel${i}`;
        gameContainer.appendChild(pixel);
    }
}

function startGame() {
    createBoard();
    score = 0;
    snake = [201, 200, 199]; // Initial snake positions
    currentDirection = 'RIGHT';
    nextDirection = 'RIGHT';
    scoreDisplay.innerText = score;
    
    placeFood();
    
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, gameSpeed);
}

// --- Core Logic ---
function gameLoop() {
    currentDirection = nextDirection;
    let head = snake[0];
    let newHead;

    // Calculate new head position based on direction
    if (currentDirection === 'RIGHT') {
        newHead = head + 1;
        if (newHead % GRID_SIZE === 0) newHead -= GRID_SIZE; // Wall Wrap
    } else if (currentDirection === 'LEFT') {
        newHead = head - 1;
        if ((head % GRID_SIZE) === 0) newHead += GRID_SIZE; // Wall Wrap
    } else if (currentDirection === 'UP') {
        newHead = head - GRID_SIZE;
        if (newHead < 0) newHead += TOTAL_PIXELS; // Wall Wrap
    } else if (currentDirection === 'DOWN') {
        newHead = head + GRID_SIZE;
        if (newHead >= TOTAL_PIXELS) newHead -= TOTAL_PIXELS; // Wall Wrap
    }

    // Check Self Collision
    if (snake.includes(newHead)) {
        gameOver();
        return;
    }

    // Move Snake
    snake.unshift(newHead);
    const pixel = document.getElementById(`pixel${newHead}`);
    if(pixel) pixel.classList.add("snakeBodyPixel");

    // Check Food Collision
    if (newHead === foodPosition) {
        score++;
        scoreDisplay.innerText = score;
        placeFood();
    } else {
        // Remove tail
        const tail = snake.pop();
        const tailPixel = document.getElementById(`pixel${tail}`);
        if(tailPixel) tailPixel.classList.remove("snakeBodyPixel");
    }
}

function placeFood() {
    let valid = false;
    while (!valid) {
        foodPosition = Math.floor(Math.random() * TOTAL_PIXELS);
        if (!snake.includes(foodPosition)) valid = true;
    }
    
    // Remove old food
    document.querySelectorAll('.food').forEach(el => el.classList.remove('food'));
    
    // Add new food
    const foodPixel = document.getElementById(`pixel${foodPosition}`);
    if(foodPixel) foodPixel.classList.add("food");
}

function gameOver() {
    clearInterval(gameInterval);
    alert(`Game Over! Final Score: ${score}`);
    startGame();
}

// --- Input Handling ---
function changeDirection(newDir) {
    // Prevent 180 degree turns
    if (currentDirection === 'LEFT' && newDir === 'RIGHT') return;
    if (currentDirection === 'RIGHT' && newDir === 'LEFT') return;
    if (currentDirection === 'UP' && newDir === 'DOWN') return;
    if (currentDirection === 'DOWN' && newDir === 'UP') return;
    
    nextDirection = newDir;
}

// Keyboard
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') changeDirection('UP');
    else if (e.key === 'ArrowDown') changeDirection('DOWN');
    else if (e.key === 'ArrowLeft') changeDirection('LEFT');
    else if (e.key === 'ArrowRight') changeDirection('RIGHT');
});

// Mobile Buttons
document.getElementById('upButton').onclick = () => changeDirection('UP');
document.getElementById('downButton').onclick = () => changeDirection('DOWN');
document.getElementById('leftButton').onclick = () => changeDirection('LEFT');
document.getElementById('rightButton').onclick = () => changeDirection('RIGHT');

// Start Game
startGame();