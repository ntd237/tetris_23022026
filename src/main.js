import { Game } from './engine/game.js';
import { Renderer } from './ui/renderer.js';
import { Controller } from './input/controller.js';

document.addEventListener('DOMContentLoaded', () => {
    // Canvas chính
    const canvasMain = document.getElementById('game-board');
    const ctxMain = canvasMain.getContext('2d');

    // Canvas cho khối tiếp theo
    const canvasNext = document.getElementById('next-piece');
    const ctxNext = canvasNext.getContext('2d');

    // Khởi tạo Game state
    const game = new Game();
    // Đặt currentTetromino thành null để hiển thị màn hình START lúc đầu
    game.currentTetromino = null;

    // Khởi tạo UI Renderer và Input Controller
    const renderer = new Renderer(game, ctxMain, ctxNext);
    const controller = new Controller(game, renderer); // Lắng nghe sự kiện input

    // Render ban đầu
    renderer.render();

    // Vòng lặp chính của Game sử dụng requestAnimationFrame
    function gameLoop(timestamp) {
        if (game.currentTetromino && !game.isPaused && !game.isGameOver) {
            // Fix trường hợp lastDropTime quá chênh lệch khi game mới start/resume
            if (game.lastDropTime === 0) {
                game.lastDropTime = timestamp;
            }
            game.update(timestamp);
        }

        renderer.render();
        requestAnimationFrame(gameLoop);
    }

    // Khởi động vòng lặp
    requestAnimationFrame(gameLoop);
});
