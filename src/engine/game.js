/**
 * @file game.js
 * @description Quản lý trạng thái, vòng lặp, tính điểm, Level và lưu trữ localStorage.
 */

import { Board } from './board.js';
import { getRandomTetromino, rotateMatrix } from './tetromino.js';

// Các hằng số điểm theo chuẩn của trò chơi (Line Clear points)
const POINTS = {
    1: 100,
    2: 300,
    3: 500,
    4: 800
};

export class Game {
    constructor() {
        this.board = new Board();
        this.resetState();
        this.highScore = this.loadHighScore();
    }

    /**
     * Tải điểm cao từ LocalStorage
     * @returns {number} Điểm cao
     */
    loadHighScore() {
        const stored = localStorage.getItem('tetrisHighScore');
        return stored ? parseInt(stored, 10) : 0;
    }

    /**
     * Lưu điểm cao vào LocalStorage
     */
    saveHighScore() {
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('tetrisHighScore', this.highScore.toString());
        }
    }

    /**
     * Đặt lại trạng thái ban đầu của trò chơi
     */
    resetState() {
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.board.reset();
        this.currentTetromino = getRandomTetromino();
        this.nextTetromino = getRandomTetromino();
        this.isGameOver = false;
        this.isPaused = false;

        // Timer dùng để drop tự động
        this.dropInterval = 1000; // Khởi đầu là 1000ms/block
        this.lastDropTime = 0;
    }

    /**
     * Bắt đầu/Chơi lại
     */
    start() {
        this.resetState();
    }

    /**
     * Tạm dừng hoặc tiếp tục
     */
    togglePause() {
        if (this.isGameOver) return;
        this.isPaused = !this.isPaused;
    }

    /**
     * Cập nhật điểm và cấp độ sau khi xóa hàng
     * @param {number} linesCleared Số hàng bị xóa
     */
    updateScore(linesCleared) {
        if (linesCleared > 0) {
            this.lines += linesCleared;
            // Tính điểm: Phụ thuộc vào cấp độ hiện tại
            this.score += POINTS[linesCleared] * this.level;

            // Lên cấp mỗi khi xóa được 10 dòng
            this.level = Math.floor(this.lines / 10) + 1;

            // Cập nhật tốc độ rơi dựa trên cấp độ (nhanh hơn nhưng không vượt quá min)
            this.dropInterval = Math.max(100, 1000 - (this.level - 1) * 100);

            // Cập nhật high score nếu cần
            this.saveHighScore();
        }
    }

    /**
     * Di chuyển khối hiện tại xuống một ô (Soft Drop hoặc Tự động drop)
     * @returns {boolean} true nếu di chuyển thành công, false nếu va chạm (bị khóa)
     */
    moveDown() {
        if (this.isGameOver || this.isPaused) return false;

        if (this.board.isValidMove(this.currentTetromino, 0, 1)) {
            this.currentTetromino.y++;
            return true;
        } else {
            // Không thể di chuyển xuống -> Gắn cứng
            this.board.freeze(this.currentTetromino);

            // Xóa hàng nếu đầy
            const linesCleared = this.board.clearLines();
            this.updateScore(linesCleared);

            // Lấy khối tiếp theo
            this.spawnNextTetromino();
            return false;
        }
    }

    /**
     * Di chuyển khối theo trục X
     * @param {number} dir - Hướng di chuyển (-1: trái, 1: phải)
     */
    move(dir) {
        if (this.isGameOver || this.isPaused) return;

        if (this.board.isValidMove(this.currentTetromino, dir, 0)) {
            this.currentTetromino.x += dir;
        }
    }

    /**
     * Xoay khối hiện tại
     */
    rotate() {
        if (this.isGameOver || this.isPaused) return;

        // Xoay khối 'O' không có ý nghĩa nên có thể bỏ qua tối ưu
        if (this.currentTetromino.type === 'O') return;

        const rotatedShape = rotateMatrix(this.currentTetromino.shape);

        // Kiểm tra xem hình dáng mới có hợp lệ không (ví dụ sát biên)
        if (this.board.isValidMove(this.currentTetromino, 0, 0, rotatedShape)) {
            this.currentTetromino.shape = rotatedShape;
        } else {
            // "Wall kick" cơ bản: Thử dịch sang trái hoặc phải để xoay
            if (this.board.isValidMove(this.currentTetromino, -1, 0, rotatedShape)) {
                this.currentTetromino.x -= 1;
                this.currentTetromino.shape = rotatedShape;
            } else if (this.board.isValidMove(this.currentTetromino, 1, 0, rotatedShape)) {
                this.currentTetromino.x += 1;
                this.currentTetromino.shape = rotatedShape;
            }
        }
    }

    /**
     * Thả khối lập tức xuống vị trí thấp nhất (Hard Drop)
     */
    hardDrop() {
        if (this.isGameOver || this.isPaused) return;

        while (this.board.isValidMove(this.currentTetromino, 0, 1)) {
            this.currentTetromino.y++;
            this.score += 2; // Thưởng điểm cho hard drop
        }

        // Khóa sau khi rớt xuống dưới cùng
        this.moveDown();
    }

    /**
     * Lấy tetromino tiếp theo và check Game Over
     */
    spawnNextTetromino() {
        this.currentTetromino = this.nextTetromino;
        this.nextTetromino = getRandomTetromino();

        // Kiểm tra GameOver (ngay khi sinh ra đã bị va chạm)
        if (!this.board.isValidMove(this.currentTetromino)) {
            this.isGameOver = true;
            this.saveHighScore();
        }
    }

    /**
     * Cập nhật vòng lặp trò chơi
     * @param {number} time Thời gian hiện tại (từ requestAnimationFrame)
     */
    update(time) {
        if (this.isGameOver || this.isPaused) return;

        const deltaTime = time - this.lastDropTime;
        if (deltaTime > this.dropInterval) {
            this.moveDown();
            this.lastDropTime = time;
        }
    }
}