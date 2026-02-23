/**
 * @file tetromino.js
 * @description Định nghĩa ma trận hình dáng 7 khối (I, J, L, O, S, T, Z) và hàm xoay khối.
 */

// Định nghĩa ma trận cho 7 loại khối Tetromino cơ bản
export const TETROMINOES = {
    I: {
        shape: [
            [0, 0, 0, 0],
            [1, 1, 1, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ],
        color: 'cyan'
    },
    J: {
        shape: [
            [1, 0, 0],
            [1, 1, 1],
            [0, 0, 0]
        ],
        color: 'blue'
    },
    L: {
        shape: [
            [0, 0, 1],
            [1, 1, 1],
            [0, 0, 0]
        ],
        color: 'orange'
    },
    O: {
        shape: [
            [1, 1],
            [1, 1]
        ],
        color: 'yellow'
    },
    S: {
        shape: [
            [0, 1, 1],
            [1, 1, 0],
            [0, 0, 0]
        ],
        color: 'green'
    },
    T: {
        shape: [
            [0, 1, 0],
            [1, 1, 1],
            [0, 0, 0]
        ],
        color: 'purple'
    },
    Z: {
        shape: [
            [1, 1, 0],
            [0, 1, 1],
            [0, 0, 0]
        ],
        color: 'red'
    }
};

/**
 * Xoay một ma trận vuông 90 độ theo chiều kim đồng hồ
 * @param {Array<Array<number>>} matrix - Ma trận đầu vào cần xoay
 * @returns {Array<Array<number>>} Ma trận đã xoay
 */
export function rotateMatrix(matrix) {
    const N = matrix.length;
    const result = Array.from({ length: N }, () => Array(N).fill(0));

    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
            result[c][N - 1 - r] = matrix[r][c];
        }
    }

    return result;
}

/**
 * Tạo một đối tượng khối mới với loại ngẫu nhiên
 * @returns {Object} Đối tượng chứa ma trận, màu sắc và vị trí bắt đầu
 */
export function getRandomTetromino() {
    const keys = Object.keys(TETROMINOES);
    const randKey = keys[Math.floor(Math.random() * keys.length)];
    const tetro = TETROMINOES[randKey];

    // Sao chép sâu ma trận để tránh thay đổi bản gốc
    const shape = tetro.shape.map(row => [...row]);

    return {
        type: randKey,
        shape: shape,
        color: tetro.color,
        // Đặt ở giữa mép trên của bảng (cột 3, 4 hoặc 5 tùy thuộc vào độ rộng bảng là 10)
        x: Math.floor((10 - shape[0].length) / 2),
        y: 0
    };
}