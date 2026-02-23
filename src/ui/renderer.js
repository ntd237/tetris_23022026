import { BOARD_WIDTH, BOARD_HEIGHT } from '../engine/board.js';

export class Renderer {
    constructor(game, ctxMain, ctxNext) {
        this.game = game;
        this.ctxMain = ctxMain;
        this.ctxNext = ctxNext;

        // Kích thước một block (ô vuông) trên canvas
        this.blockSizeMain = ctxMain.canvas.width / BOARD_WIDTH;
        // Kích thước block trên canvas next piece (4x4)
        this.blockSizeNext = ctxNext.canvas.width / 4;

        // Lấy các DOM elements
        this.scoreEl = document.getElementById('score');
        this.highScoreEl = document.getElementById('high-score');
        this.levelEl = document.getElementById('level');
        this.linesEl = document.getElementById('lines');

        this.overlayEl = document.getElementById('game-overlay');
        this.overlayTitleEl = document.getElementById('overlay-title');
        this.finalScoreDisplayEl = document.getElementById('final-score-display');
        this.finalScoreEl = document.getElementById('final-score');
        this.startBtn = document.getElementById('start-btn');
    }

    /**
     * Hàm render chính, gọi mỗi frame
     */
    render() {
        this.clearCanvas(this.ctxMain);
        this.clearCanvas(this.ctxNext);

        this.drawGrid();
        this.drawBoard();

        if (this.game.currentTetromino) {
            this.drawTetromino(
                this.ctxMain,
                this.game.currentTetromino,
                this.game.currentTetromino.x,
                this.game.currentTetromino.y,
                this.blockSizeMain
            );
        }

        if (this.game.nextTetromino) {
            this.drawNextTetromino();
        }

        this.updateDOM();
        this.updateOverlay();
    }

    /**
     * Xóa nội dung canvas
     */
    clearCanvas(ctx) {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    }

    /**
     * Vẽ lưới (grid) mờ làm nền
     */
    drawGrid() {
        this.ctxMain.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctxMain.lineWidth = 1;

        for (let x = 0; x <= BOARD_WIDTH; x++) {
            this.ctxMain.beginPath();
            this.ctxMain.moveTo(x * this.blockSizeMain, 0);
            this.ctxMain.lineTo(x * this.blockSizeMain, this.ctxMain.canvas.height);
            this.ctxMain.stroke();
        }

        for (let y = 0; y <= BOARD_HEIGHT; y++) {
            this.ctxMain.beginPath();
            this.ctxMain.moveTo(0, y * this.blockSizeMain);
            this.ctxMain.lineTo(this.ctxMain.canvas.width, y * this.blockSizeMain);
            this.ctxMain.stroke();
        }
    }

    /**
     * Vẽ các khối đã cố định trên bảng
     */
    drawBoard() {
        for (let y = 0; y < BOARD_HEIGHT; y++) {
            for (let x = 0; x < BOARD_WIDTH; x++) {
                // Trong board.js, ô trống là 0, ô có màu chứa mã màu (string)
                const color = this.game.board.grid[y][x];
                if (color !== 0) {
                    this.drawBlock(this.ctxMain, x, y, color, this.blockSizeMain);
                }
            }
        }
    }

    /**
     * Vẽ một tetromino (khối hiện tại hoặc khối tiếp theo)
     */
    drawTetromino(ctx, tetromino, offsetX, offsetY, blockSize) {
        for (let y = 0; y < tetromino.shape.length; y++) {
            for (let x = 0; x < tetromino.shape[y].length; x++) {
                if (tetromino.shape[y][x]) {
                    this.drawBlock(ctx, offsetX + x, offsetY + y, tetromino.color, blockSize);
                }
            }
        }
    }

    /**
     * Vẽ khối tiếp theo ở góc phải
     */
    drawNextTetromino() {
        const tetro = this.game.nextTetromino;
        // Căn giữa khối trong canvas next piece (kích thước 4x4)
        const offsetX = (4 - tetro.shape[0].length) / 2;
        const offsetY = (4 - tetro.shape.length) / 2;

        this.drawTetromino(this.ctxNext, tetro, offsetX, offsetY, this.blockSizeNext);
    }

    /**
     * Vẽ một ô vuông (block) với hiệu ứng
     */
    drawBlock(ctx, x, y, color, blockSize) {
        ctx.fillStyle = color;
        ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize);

        ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x * blockSize, y * blockSize, blockSize, blockSize);

        // Highlight tạo hiệu ứng 3D nhẹ
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fillRect(x * blockSize, y * blockSize, blockSize, blockSize * 0.15);

        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(x * blockSize, y * blockSize + blockSize * 0.85, blockSize, blockSize * 0.15);
    }

    /**
     * Cập nhật điểm số, level và lines lên giao diện
     */
    updateDOM() {
        this.scoreEl.innerText = this.game.score;
        this.highScoreEl.innerText = this.game.highScore;
        this.levelEl.innerText = this.game.level;
        this.linesEl.innerText = this.game.lines;
    }

    /**
     * Cập nhật trạng thái hiển thị của màn hình Overlay (Game Over / Pause / Start)
     */
    updateOverlay() {
        // Tuỳ thuộc vào CSS `.hidden { display: none; }`
        if (this.game.isGameOver) {
            this.overlayEl.classList.remove('hidden');
            this.overlayEl.style.display = 'flex';
            this.overlayTitleEl.innerText = 'GAME OVER';
            this.overlayTitleEl.setAttribute('data-text', 'GAME OVER');
            this.finalScoreDisplayEl.classList.remove('hidden');
            this.finalScoreDisplayEl.style.display = 'block';
            this.finalScoreEl.innerText = this.game.score;
            this.startBtn.innerText = 'PLAY AGAIN';
        } else if (this.game.isPaused) {
            this.overlayEl.classList.remove('hidden');
            this.overlayEl.style.display = 'flex';
            this.overlayTitleEl.innerText = 'PAUSED';
            this.overlayTitleEl.setAttribute('data-text', 'PAUSED');
            this.finalScoreDisplayEl.classList.add('hidden');
            this.finalScoreDisplayEl.style.display = 'none';
            this.startBtn.innerText = 'RESUME';
        } else if (!this.game.currentTetromino) {
            // Màn hình bắt đầu
            this.overlayEl.classList.remove('hidden');
            this.overlayEl.style.display = 'flex';
            this.overlayTitleEl.innerText = 'TETRIS';
            this.overlayTitleEl.setAttribute('data-text', 'TETRIS');
            this.finalScoreDisplayEl.classList.add('hidden');
            this.finalScoreDisplayEl.style.display = 'none';
            this.startBtn.innerText = 'PLAY';
        } else {
            // Đang chơi
            this.overlayEl.classList.add('hidden');
            this.overlayEl.style.display = 'none';
        }
    }
}
