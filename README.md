# Tetris Web

Dự án game xếp gạch (Tetris) cổ điển được xây dựng trên nền tảng Web với thiết kế giao diện hiện đại, thân thiện và hỗ trợ đầy đủ cho cả trình duyệt trên máy tính và thiết bị di động.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)

---

## 📌 Mục lục
- [Giới thiệu](#-giới-thiệu)
  - [Vấn đề](#vấn-đề)
  - [Giải pháp](#giải-pháp)
  - [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Tính năng](#-tính-năng)
- [Hướng dẫn cài đặt](#-hướng-dẫn-cài-đặt)
- [Hướng dẫn sử dụng](#-hướng-dẫn-sử-dụng)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Ví dụ minh họa](#-ví-dụ-minh-họa)
- [Giấy phép](#-giấy-phép)
- [Thông tin liên hệ](#-thông-tin-liên-hệ)

---

## 📖 Giới thiệu

Dự án này mang đến trải nghiệm chơi game Tetris mượt mà ngay trên trình duyệt mà không cần cài đặt phức tạp.

### Vấn đề
- ❌ Hầu hết các game web cũ không hỗ trợ tốt giao diện mobile hoặc điều khiển cảm ứng.
- ❌ Các game hiện đại thường quá nặng, đi kèm nhiều quảng cáo hoặc yêu cầu tải về.
- ❌ Khó khăn trong việc tìm kiếm một phiên bản Tetris thuần túy, sạch sẽ và mã nguồn mở để học tập.

### Giải pháp
- ✅ Thiết kế Responsive hoàn hảo cho mọi loại màn hình (Mobile, Tablet, Desktop).
- ✅ Sử dụng công nghệ Web tiêu chuẩn (HTML5/Vanilla JS) giúp game chạy cực nhẹ và nhanh.
- ✅ Hệ thống điều khiển cảm ứng (Touch controls) được tối ưu hóa cho di động.
- ✅ Mã nguồn được tổ chức theo module, dễ hiểu và dễ mở rộng.

### Công nghệ sử dụng
- **Ngôn ngữ**: Vanilla JavaScript (ES6+).
- **Đồ họa**: HTML5 Canvas API.
- **Giao diện**: CSS3 (Flexbox/Grid, Glassmorphism).
- **Hệ thống**: Game Loop dựa trên `requestAnimationFrame`.

---

## ✨ Tính năng

### Tính năng cốt lõi
- **Luật chơi cổ điển**: Đầy đủ cơ chế xoay, di chuyển và xóa hàng.
- **Hệ thống điểm số**: Tính điểm dựa trên số hàng xóa được đồng thời.
- **Tăng độ khó**: Tốc độ rơi tăng dần theo thời gian/điểm số.
- **Ghost Piece**: Hiển thị vị trí rơi dự kiến của khối gạch.

### Tính năng nâng cao
- **Responsive Design**: Tự động điều chỉnh kích thước Canvas theo cửa sổ trình duyệt.
- **Touch Controls**: Các nút bấm ảo mượt mà dành cho người dùng di động.

### Sắp ra mắt (Coming Soon)
- [ ] Chế độ chơi Offline (PWA).
- [ ] Bảng xếp hạng cục bộ (Local High Scores).
- [ ] Hiệu ứng âm thanh và nhạc nền.

---

## 🛠 Hướng dẫn cài đặt

Vì đây là ứng dụng web tĩnh, quá trình cài đặt vô cùng đơn giản:

1. **Clone repository**:
   ```bash
   git clone https://github.com/ntd237/tetris_23022026.git
   ```
2. **Truy cập thư mục**:
   ```bash
   cd tetris_23022026
   ```
3. **Chạy ứng dụng**:
   - Mở file `index.html` bằng trình duyệt bất kỳ.
   - Hoặc sử dụng extension **Live Server** của VS Code để có trải nghiệm tốt nhất (tự động reload khi sửa code).

---

## 🎮 Hướng dẫn sử dụng

### Cách điều khiển
- **Bàn phím (Máy tính)**:
  - `⬅️ / ➡️`: Di chuyển trái/phải.
  - `⬆️`: Xoay khối gạch.
  - `⬇️`: Rơi nhanh (Soft drop).
  - `Space`: Thả rơi ngay lập tức (Hard drop).
- **Cảm ứng (Di động)**:
  - Sử dụng các icon điều khiển được tích hợp sẵn ở phía dưới màn hình game.

---

## 📂 Cấu trúc dự án

```text
tetris_23022026/
├── index.html              # Trang chủ và cấu trúc UI chính
├── style.css               # Định dạng giao diện và hiệu ứng Glassmorphism
├── .gitignore              # Cấu hình bỏ qua các file không cần thiết
├── src/                    # Mã nguồn JavaScript
│   ├── main.js             # Điểm khởi đầu của ứng dụng
│   ├── engine/             # Logic cốt lõi của trò chơi
│   │   ├── board.js        # Quản lý lưới game và xử lý va chạm
│   │   ├── game.js         # Quản lý trạng thái, vòng lặp game
│   │   └── tetromino.js    # Định nghĩa các khối hình và logic xoay
│   ├── input/
│   │   └── controller.js   # Xử lý sự kiện từ bàn phím và cảm ứng
│   └── ui/
│       └── renderer.js     # Chịu trách nhiệm vẽ lên Canvas
└── README.md               # Tài liệu hướng dẫn (File này)
```

---

## 📄 Giấy phép

Dự án này được phát hành dưới giấy phép **MIT**. Xem tệp `LICENSE` để biết thêm chi tiết.

---

## 📧 Thông tin liên hệ

- **Tác giả**: `ntd237`  
- **Email**: `ntd237.work@gmail.com`  
- **GitHub**: [https://github.com/ntd237](https://github.com/ntd237)

---
*Phát triển với ❤️ bởi ntd237 - 2026*
