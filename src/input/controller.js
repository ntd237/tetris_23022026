export class Controller {
    constructor(game, renderer) {
        this.game = game;
        this.renderer = renderer;

        this.setupKeyboard();
        this.setupVirtualButtons();
        this.setupStartButton();
    }

    /**
     * Lắng nghe sự kiện bàn phím
     */
    setupKeyboard() {
        document.addEventListener('keydown', (e) => {
            // Ngăn việc cuộn trang bằng phím điều hướng hoặc space
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
                e.preventDefault();
            }

            // Xử lý Start/Pause/Restart
            if (!this.game.currentTetromino || this.game.isGameOver) {
                if (e.code === 'Space' || e.code === 'Enter') {
                    this.handleStartPause();
                }
                return;
            }

            switch (e.code) {
                case 'ArrowLeft':
                    this.game.move(-1);
                    break;
                case 'ArrowRight':
                    this.game.move(1);
                    break;
                case 'ArrowDown':
                    this.game.moveDown();
                    if (!this.game.isPaused) this.game.score += 1; // Thêm điểm nhỏ cho soft drop
                    break;
                case 'ArrowUp':
                    this.game.rotate();
                    break;
                case 'Space':
                    this.game.hardDrop();
                    break;
                case 'Escape':
                case 'KeyP':
                    this.handleStartPause();
                    break;
            }

            // Render ngay để tạo cảm giác mượt mà
            this.renderer.render();
        });
    }

    /**
     * Lắng nghe sự kiện trên các nút điều khiển ảo (Mobile Controls)
     */
    setupVirtualButtons() {
        const btnLeft = document.getElementById('btn-left');
        const btnRight = document.getElementById('btn-right');
        const btnDown = document.getElementById('btn-down');
        const btnRotate = document.getElementById('btn-rotate');
        const btnDrop = document.getElementById('btn-drop');

        const addInteraction = (el, action) => {
            if (!el) return;
            const handler = (e) => {
                e.preventDefault(); // Tránh scroll, zoom hoặc double tap
                if (this.game.isGameOver || this.game.isPaused || !this.game.currentTetromino) return;
                action();
                this.renderer.render();
            };

            // Hỗ trợ cả thao tác chạm (Mobile) và click chuột (Desktop)
            el.addEventListener('touchstart', handler, { passive: false });
            el.addEventListener('mousedown', handler);
        };

        addInteraction(btnLeft, () => this.game.move(-1));
        addInteraction(btnRight, () => this.game.move(1));
        addInteraction(btnDown, () => {
            this.game.moveDown();
            this.game.score += 1;
        });
        addInteraction(btnRotate, () => this.game.rotate());
        addInteraction(btnDrop, () => this.game.hardDrop());
    }

    /**
     * Cài đặt sự kiện cho nút ở Overlay (PLAY, RESUME, PLAY AGAIN)
     */
    setupStartButton() {
        const startBtn = document.getElementById('start-btn');
        if (startBtn) {
            startBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleStartPause();
            });
        }
    }

    /**
     * Hàm dùng chung xử lý vòng đời trò chơi qua nút bấm hoặc phím Enter/Space/Escape
     */
    handleStartPause() {
        if (this.game.isGameOver) {
            // Chơi lại
            this.game.start();
            // Đảm bảo không bị rớt khối ngay lập tức
            this.game.lastDropTime = performance.now();
        } else if (this.game.isPaused) {
            // Tiếp tục
            this.game.togglePause();
            this.game.lastDropTime = performance.now();
        } else if (!this.game.currentTetromino) {
            // Bắt đầu lần đầu
            this.game.start();
            this.game.lastDropTime = performance.now();
        } else {
            // Đang chơi -> Tạm dừng
            this.game.togglePause();
        }

        this.renderer.render();
    }
}
