document.addEventListener('DOMContentLoaded', () => {
            // Game state variables
            let gameBoard = ['', '', '', '', '', '', '', '', ''];
            let currentPlayer = 'X';
            let gameActive = true;
            let scores = {
                X: 0,
                O: 0,
                draw: 0
            };

            // DOM elements
            const cells = document.querySelectorAll('.cell');
            const currentPlayerDisplay = document.getElementById('currentPlayer');
            const gameMessage = document.getElementById('gameMessage');
            const resetBtn = document.getElementById('resetBtn');
            const resetScoreBtn = document.getElementById('resetScoreBtn');
            const scoreXDisplay = document.getElementById('scoreX');
            const scoreODisplay = document.getElementById('scoreO');
            const scoreDrawDisplay = document.getElementById('scoreDraw');

            // Winning combinations
            const winningConditions = [
                [0, 1, 2],
                [3, 4, 5],
                [6, 7, 8],
                [0, 3, 6],
                [1, 4, 7],
                [2, 5, 8],
                [0, 4, 8],
                [2, 4, 6]
            ];

            // Initialize game
            function initGame() {
                cells.forEach(cell => {
                    cell.addEventListener('click', handleCellClick);
                });
                resetBtn.addEventListener('click', resetGame);
                resetScoreBtn.addEventListener('click', resetScore);
                updateScoreDisplay();
            }

            // Handle cell click
            function handleCellClick(e) {
                const cell = e.target;
                const index = parseInt(cell.getAttribute('data-index'));

                if (gameBoard[index] !== '' || !gameActive) {
                    return;
                }

                // Update game state
                gameBoard[index] = currentPlayer;
                cell.textContent = currentPlayer;
                cell.classList.add(currentPlayer.toLowerCase());

                // Check for win or draw
                checkResult();
            }

            // Check game result
            function checkResult() {
                let roundWon = false;
                
                for (let i = 0; i < winningConditions.length; i++) {
                    const [a, b, c] = winningConditions[i];
                    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
                        roundWon = true;
                        break;
                    }
                }

                if (roundWon) {
                    gameMessage.textContent = `Player ${currentPlayer} wins!`;
                    gameMessage.classList.add('winner-message');
                    gameActive = false;
                    scores[currentPlayer]++;
                    updateScoreDisplay();
                    return;
                }

                // Check for draw
                if (!gameBoard.includes('')) {
                    gameMessage.textContent = 'Game ended in a draw!';
                    gameMessage.classList.add('draw-message');
                    gameActive = false;
                    scores.draw++;
                    updateScoreDisplay();
                    return;
                }

                // Continue game
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                currentPlayerDisplay.textContent = `Player ${currentPlayer}'s Turn`;
            }

            // Reset game
            function resetGame() {
                gameBoard = ['', '', '', '', '', '', '', '', ''];
                gameActive = true;
                currentPlayer = 'X';
                currentPlayerDisplay.textContent = `Player ${currentPlayer}'s Turn`;
                gameMessage.textContent = '';
                gameMessage.classList.remove('winner-message', 'draw-message');
                
                cells.forEach(cell => {
                    cell.textContent = '';
                    cell.classList.remove('x', 'o');
                });
            }

            // Reset score
            function resetScore() {
                scores = { X: 0, O: 0, draw: 0 };
                updateScoreDisplay();
            }

            // Update score display
            function updateScoreDisplay() {
                scoreXDisplay.textContent = scores.X;
                scoreODisplay.textContent = scores.O;
                scoreDrawDisplay.textContent = scores.draw;
            }

            // Start the game
            initGame();
        });