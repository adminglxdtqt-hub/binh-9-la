# Binh 9 lá

Game bài Việt Nam: mỗi người 9 lá, xếp thành 3 chi theo luật bài cào tố. Chơi với 1 đến 4 bot, chạy được khi không có mạng.

## Cài lên iPhone

1. Mở link game bằng Safari khi có mạng.
2. Bấm Chia sẻ, rồi Thêm vào Màn hình chính.
3. Mở game từ icon mới khi vẫn còn mạng, đợi dòng "Đã lưu vào máy" ở cuối trang.

## Các file

- `engine.js`: luật chơi, tính điểm và bot
- `index.html`: giao diện
- `sw.js`: lưu game để chơi offline. Mỗi lần sửa game phải tăng `VERSION` trong file này.
- `engine.test.js`: kiểm tra luật, chạy bằng `node --test`
