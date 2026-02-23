/**
 * @file board.js
 * @description Quản lý ma trận lưới 10x20, kiểm tra va chạm và xóa hàng.
 */

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export class Board {
    constructor() {
        this.grid = this.getEmptyGrid();
    }

    /**
     * Tạo một ma trận lưới rỗng 10x20
     * @returns {Array<Array<number|string>>} Ma trận rỗng
     */
    getEmptyGrid() {
        return Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(0));
    }

    /**
     * Khởi tạo lại bảng
     */
    reset() {
        this.grid = this.getEmptyGrid();
    }

    /**
     * Kiểm tra va chạm của khối hiện tại với biên lưới hoặc các khối đã cố định
     * @param {Object} tetromino - Đối tượng khối cần kiểm tra
     * @param {number} offsetX - Độ dời trục x (0 để giữ nguyên, -1/1 để sang ngang)
     * @param {number} offsetY - Độ dời trục y (0 để giữ nguyên, 1 để xuống)
     * @param {Array<Array<number>>} shape - Tùy chọn truyền hình dạng (để kiểm tra sau khi xoay)
     * @returns {boolean} true nếu có va chạm
     */
    isValidMove(tetromino, offsetX = 0, offsetY = 0, shape = tetromino.shape) {
        for (let y = 0; y < shape.length; y++) {
            for (let x = 0; x < shape[y].length; x++) {
                if (shape[y][x]) {
                    const newX = tetromino.x + x + offsetX;
                    const newY = tetromino.y + y + offsetY;

                    // Kiểm tra biên ngoài (trái, phải, dưới cùng)
                    if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
                        return false; // Ra ngoài bảng
                    }

                    // Không cần kiểm tra biên trên vì khối sinh ra ở y=0
                    // Nếu là âm, chưa vào trong bảng
                    if (newY < 0) {
                        continue;
                    }

                    // Kiểm tra va chạm với các ô đã có ở trong lưới (ô khác 0)
                    if (this.grid[newY][newX] !== 0) {
                        return false; // Va chạm với khối đã đóng băng
                    }
                }
            }
        }
        return true;
    }

    /**
     * Gắn cố định (freeze) khối hiện tại vào lưới
     * @param {Object} tetromino - Đối tượng khối cần gắn
     */
    freeze(tetromino) {
        for (let y = 0; y < tetromino.shape.length; y++) {
            for (let x = 0; x < tetromino.shape[y].length; x++) {
                if (tetromino.shape[y][x]) {
                    const boardY = tetromino.y + y;
                    const boardX = tetromino.x + x;

                    // Chỉ gắn vào lưới nếu tọa độ nằm trong biên
                    if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
                        this.grid[boardY][boardX] = tetromino.color;
                    }
                }
            }
        }
    }

    /**
     * Xóa các hàng đã đầy và dịch các hàng ở trên xuống
     * @returns {number} Số hàng đã bị xóa
     */
    clearLines() {
        let linesCleared = 0;

        for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
            // Kiểm tra hàng hiện tại xem có đầy đủ không
            const isRowFull = this.grid[y].every(cell => cell !== 0);

            if (isRowFull) {
                // Xóa hàng bằng cách cắt nó ra khỏi ma trận
                this.grid.splice(y, 1);
                // Thêm một hàng trống vào đỉnh lưới
                this.grid.unshift(Array(BOARD_WIDTH).fill(0));

                linesCleared++;

                // Do đã đẩy một hàng ở trên xuống hàng hiện tại (y)
                // Ta cần kiểm tra lại hàng y ở bước lặp tiếp theo
                y++;
            }
        }

        return linesCleared;
    }
}