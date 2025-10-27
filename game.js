// Game constants
const GRID_WIDTH = 28;
const GRID_HEIGHT = 31;
const CELL_SIZE = 20;
const EMPTY = 0;
const WALL = 1;
const DOT = 2;
const PACMAN = 3;
const GHOST = 4;

// Define the maze layout (1 for walls, 0 for paths)
const MAZE_LAYOUT = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
    [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,1,1,1,0,0,1,1,1,0,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,1,0,0,0,0,0,0,1,0,1,1,0,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,0,1,1,0,1,0,0,0,0,0,0,1,0,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
    [1,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1],
    [1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1],
    [1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1],
    [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Game state
let board = [];
let score = 0;
let lives = 3;
let pacmanPos = { x: 1, y: 1 };
let ghostPos = { x: 10, y: 10 };
let gameInterval;
let isGameOver = false;
let isGameStarted = false;
let ghostSpeed = 400; // milliseconds between ghost moves
let lastDirection = { x: 1, y: 0 }; // Initial direction (right)

// Initialize the game board
function initializeBoard() {
    board = [];
    // Create board from maze layout
    for (let i = 0; i < GRID_HEIGHT; i++) {
        board[i] = [];
        for (let j = 0; j < GRID_WIDTH; j++) {
            if (MAZE_LAYOUT[i][j] === 1) {
                board[i][j] = WALL;
            } else {
                board[i][j] = DOT;
            }
        }
    }

    // Set initial positions
    pacmanPos = { x: 1, y: 1 };
    ghostPos = { x: GRID_WIDTH - 2, y: GRID_HEIGHT - 2 };

    // Place Pacman and Ghost
    board[pacmanPos.y][pacmanPos.x] = PACMAN;
    board[ghostPos.y][ghostPos.x] = GHOST;
    
    // Remove dot from Pacman's starting position
    board[1][1] = EMPTY;
}

// Render the game board
function renderBoard() {
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = '';

    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            const cell = document.createElement('div');
            cell.style.width = CELL_SIZE + 'px';
            cell.style.height = CELL_SIZE + 'px';

            switch (board[i][j]) {
                case WALL:
                    cell.classList.add('wall');
                    break;
                case DOT:
                    cell.classList.add('dot');
                    break;
                case PACMAN:
                    cell.classList.add('pacman');
                    break;
                case GHOST:
                    cell.classList.add('ghost');
                    break;
            }

            gameBoard.appendChild(cell);
        }
    }

    // Update score and lives
    document.getElementById('score').textContent = score;
    document.getElementById('lives').textContent = lives;
}

// Move Pacman
function movePacman(dx, dy) {
    if (isGameOver) return;

    const newX = pacmanPos.x + dx;
    const newY = pacmanPos.y + dy;

    if (board[newY][newX] !== WALL) {
        // Remove Pacman from current position
        board[pacmanPos.y][pacmanPos.x] = EMPTY;

        // If there's a dot, increase score
        if (board[newY][newX] === DOT) {
            score += 10;
            checkWinCondition();
        }

        // Update Pacman's position
        pacmanPos.x = newX;
        pacmanPos.y = newY;
        board[pacmanPos.y][pacmanPos.x] = PACMAN;

        renderBoard();
    }
}

// Move Ghost
function moveGhost() {
    if (isGameOver) return;

    // Get possible directions
    const directions = [
        { x: -1, y: 0 }, // left
        { x: 1, y: 0 },  // right
        { x: 0, y: -1 }, // up
        { x: 0, y: 1 }   // down
    ];

    // Filter valid moves
    const validMoves = directions.filter(dir => {
        const newX = ghostPos.x + dir.x;
        const newY = ghostPos.y + dir.y;
        return board[newY][newX] !== WALL;
    });

    if (validMoves.length > 0) {
        // Calculate distances to Pacman for each valid move
        const distances = validMoves.map(move => {
            const dx = pacmanPos.x - (ghostPos.x + move.x);
            const dy = pacmanPos.y - (ghostPos.y + move.y);
            return { move, distance: Math.sqrt(dx * dx + dy * dy) };
        });

        // Sort by distance and choose the shortest path
        distances.sort((a, b) => a.distance - b.distance);
        const bestMove = distances[0].move;

        // Remove ghost from current position
        board[ghostPos.y][ghostPos.x] = EMPTY;

    // Update ghost position
    ghostPos.x = newX;
    ghostPos.y = newY;

    // Check for collision with Pacman
    if (ghostPos.x === pacmanPos.x && ghostPos.y === pacmanPos.y) {
        handleCollision();
    }

    board[ghostPos.y][ghostPos.x] = GHOST;
    renderBoard();
}

// Handle collision between Pacman and Ghost
function handleCollision() {
    lives--;
    if (lives === 0) {
        gameOver();
    } else {
        // Reset positions
        pacmanPos = { x: 1, y: 1 };
        ghostPos = { x: 10, y: 10 };
    }
}

// Check win condition
function checkWinCondition() {
    let dotsRemaining = false;
    for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
            if (board[i][j] === DOT) {
                dotsRemaining = true;
                break;
            }
        }
    }

    if (!dotsRemaining) {
        document.getElementById('game-status').textContent = 'You Win!';
        isGameOver = true;
        clearInterval(gameInterval);
    }
}

// Game over
function gameOver() {
    document.getElementById('game-status').textContent = 'Game Over!';
    isGameOver = true;
    clearInterval(gameInterval);
}

// Initialize the game
function initGame() {
    score = 0;
    lives = 3;
    isGameOver = false;
    pacmanPos = { x: 1, y: 1 };
    ghostPos = { x: 10, y: 10 };
    lastDirection = { x: 1, y: 0 };
    document.getElementById('game-status').textContent = '';
    
    initializeBoard();
    renderBoard();

    if (gameInterval) {
        clearInterval(gameInterval);
    }

    // Set up keyboard controls if not already set
    if (!isGameStarted) {
        document.addEventListener('keydown', handleKeyPress);
        isGameStarted = true;
    }

    // Start ghost movement
    gameInterval = setInterval(moveGhost, ghostSpeed);
    
    // Update UI buttons
    document.getElementById('startGame').style.display = 'none';
    document.getElementById('restartGame').style.display = 'none';
}

// Handle keyboard input
function handleKeyPress(e) {
    if (isGameOver) return;
    
    switch (e.key) {
        case 'ArrowUp':
            lastDirection = { x: 0, y: -1 };
            movePacman(0, -1);
            break;
        case 'ArrowDown':
            lastDirection = { x: 0, y: 1 };
            movePacman(0, 1);
            break;
        case 'ArrowLeft':
            lastDirection = { x: -1, y: 0 };
            movePacman(-1, 0);
            break;
        case 'ArrowRight':
            lastDirection = { x: 1, y: 0 };
            movePacman(1, 0);
            break;
    }
}

// Set up game controls
function setupGameControls() {
    const startButton = document.getElementById('startGame');
    const restartButton = document.getElementById('restartGame');

    startButton.addEventListener('click', () => {
        initGame();
    });

    restartButton.addEventListener('click', () => {
        initGame();
    });
}

// Update the gameOver function
function gameOver() {
    isGameOver = true;
    clearInterval(gameInterval);
    document.getElementById('game-status').textContent = 'Game Over!';
    document.getElementById('restartGame').style.display = 'block';
}

// Window load event
window.onload = () => {
    setupGameControls();
    initializeBoard();
    renderBoard();
};