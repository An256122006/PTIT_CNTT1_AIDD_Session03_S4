# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Đọc đủ 14 ghi chép trong `ex11/docs/team-notes.md`. Phân loại từng mục vào đúng một nơi trong `AGENTS.md`, `.agents/rules/`, bàn giao, lời giao, hoặc bỏ; giải quyết mâu thuẫn màu bằng cách kiểm source; so sánh một `AGENTS.md` với nhiều rule files; chọn cấu trúc và đặt vào `starter-booking-app/`; soạn ba câu kiểm tra quy ước trong hội thoại mới. | Tạo một `AGENTS.md` ngắn, hai rule files theo nhóm file, bảng phân loại đủ 14 dòng, phần so sánh và ba câu hỏi kèm đáp án mong đợi. Xác định #8 là trạng thái đã cũ vì handler và route lưu giờ đã có; giữ #14 làm bước bàn giao để kiểm xung đột. | Đếm 14 dòng; so màu với `src/styles.css`; so logic lưu giờ với `src/MyBookings.jsx` và `server/index.js`; kiểm frontmatter và globs của hai rule files. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Ghi chú #6 đề nghị màu xanh từ mockup cũ, trái với màu đỏ trong ghi chú #2 và `--primary` hiện tại.
- **Phát hiện bằng cách nào:** Đối chiếu `team-notes.md` với `starter-booking-app/src/styles.css`.
- **Đã xử lý và kiểm lại ra sao:** Chọn `#b3121b`; đánh dấu #6 là dữ liệu cũ trong bảng phân loại và rule giao diện. Không giữ cả hai giá trị.

## 3. Kiểm tra quy tắc

- Build app: chưa chạy trong bài phân loại này.
- Đọc source: thấy UI gọi `PATCH /api/bookings/:id/reschedule`, server kiểm tra giờ trùng và trả 409 trước khi cập nhật.
- Hội thoại mới: ba câu hỏi và đáp án mong đợi đã chuẩn bị ở `analysis.md`. Đã thử mở Antigravity nhưng thao tác điều khiển bị dừng bằng phím Escape trước khi tạo hội thoại; chưa ghi nhận câu trả lời.
- Ảnh chụp: chưa có file trong `evidence/`.
