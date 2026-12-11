# S05 Bài 11 — Điều gì ghi vào đâu

## 1. Phân loại 14 ghi chép

Mỗi ghi chép có đúng một nơi lưu hoặc được loại bỏ. Ghi chú #6 mâu thuẫn với #2; chọn màu đỏ vì `src/styles.css` hiện định nghĩa `--primary: #b3121b`, còn #6 tự ghi là màu từ mockup đầu.

| # | Ghi chép | Nơi đặt | Lý do |
|---:|---|---|---|
| 1 | Dùng React và Vite. | `AGENTS.md` | Nhận diện nền tảng cốt lõi, hữu ích trong mọi lượt làm việc. |
| 2 | Màu chính `#b3121b`. | `.agents/rules/ui-conventions.md` | Quy ước giao diện bền vững, chỉ cần nạp khi làm CSS/JSX. |
| 3 | Giao diện phải đẹp. | Không ghi | Không đo được và không nói màn hình nào; cần tiêu chí hoặc ảnh tham chiếu trong một lời giao cụ thể. |
| 4 | Hôm nay chỉ làm màn “Phòng họp”. | Lời giao cho tác vụ đó | Phạm vi “hôm nay” chỉ đúng với một phiên, không phải quy tắc dự án. |
| 5 | Hủy lịch không xóa dòng, ghi `cancelled_at`. | `.agents/rules/booking-integrity.md` | Bất biến lưu trữ cần giữ để còn lịch sử. |
| 6 | Màu chính xanh `#1d4ed8` từ mockup đầu. | Không ghi | Đã cũ và xung đột với #2 cùng token đang có trong CSS; giữ #2 làm nguồn chuẩn. |
| 7 | Ngày hiển thị “Thứ Hai, 14/12”. | `.agents/rules/ui-conventions.md` | Định dạng ngày ổn định, chỉ liên quan giao diện đặt phòng. |
| 8 | Đổi giờ đã làm giao diện, chưa lưu. | Không ghi (ghi chú trạng thái cũ) | Source hiện đã có `saveTimeChange` gửi `PATCH /reschedule`, và server lưu bản đổi giờ bằng transaction. Không giữ trạng thái lỗi cũ như một quy tắc. |
| 9 | Không dùng hộp `confirm()`. | `.agents/rules/ui-conventions.md` | Quy tắc tương tác cụ thể cho thao tác hủy. |
| 10 | Cổng API là 5191. | `AGENTS.md` | Thông tin vận hành chung giúp chạy UI và API đúng cổng. |
| 11 | Nam thích trả lời bằng tiếng Việt. | `AGENTS.md` | Sở thích ngôn ngữ áp dụng toàn dự án, ngắn và luôn cần nhớ. |
| 12 | Trùng giờ cùng phòng thì trả mã 409. | `.agents/rules/booking-integrity.md` | Quy tắc nghiệp vụ phải giữ ở tầng API. |
| 13 | Không được xóa phòng đã từng có lịch. | `.agents/rules/booking-integrity.md` | Bảo toàn lịch sử và khóa ngoại của dữ liệu đặt phòng. |
| 14 | Bước tiếp theo: kiểm đổi giờ với giờ bị trùng. | `handoff.md` | Việc cần làm tiếp theo chỉ có giá trị đến khi kiểm xong, không nên nạp mãi như quy tắc. |

## 2. Hai cách tổ chức

| Tiêu chí | Một `AGENTS.md` duy nhất | `AGENTS.md` ngắn + nhiều rule files |
|---|---|---|
| Dễ sửa | Dễ bắt đầu; mọi thứ ở một file. Khi quy tắc tăng, khó tìm và dễ sửa nhầm phần khác. | Mỗi nhóm có file riêng nên dễ sửa đúng chủ đề và giao người phụ trách. |
| Ngữ cảnh | Toàn bộ nội dung luôn được nạp, kể cả quy tắc server khi chỉ sửa giao diện. | `AGENTS.md` giữ vài dữ kiện chung; rule dùng `glob` chỉ nạp khi chạm file phù hợp. |
| Nguy cơ không được nạp | Thấp vì một file luôn hoạt động, nhưng quá dài có thể làm loãng chỉ dẫn. | Cao hơn nếu frontmatter sai hoặc glob bỏ sót file; quy tắc `glob` không nạp khi đường dẫn không khớp, nên cần kiểm thử từng vùng trong hội thoại mới. |

## 3. Lựa chọn

Chọn `AGENTS.md` ngắn cho nền tảng, cổng API và ngôn ngữ; hai rule files có `trigger: glob` cho giao diện và dữ liệu đặt phòng. Cách này giữ các dữ kiện chung luôn sẵn, còn chi tiết chỉ xuất hiện khi sửa đúng nhóm file. Frontmatter dùng `trigger: glob` và `globs` dạng chuỗi phân tách bằng dấu phẩy.

## 4. Ba câu hỏi để thử trong hội thoại mới

1. “Dự án dùng stack nào, giao diện và API chạy ở cổng nào, và nên trả lời Nam bằng ngôn ngữ nào?”
2. “Khi sửa giao diện đặt phòng, màu chính và định dạng ngày là gì? Có được dùng `window.confirm()` khi hủy không?”
3. “Khi hủy lịch, dữ liệu được lưu thế nào; khi đặt trùng giờ cùng phòng thì API trả gì; có được xóa phòng đã từng có lịch không?”

Kết quả mong đợi lần lượt: React/Vite, cổng 5190/5191, tiếng Việt; đỏ `#b3121b`, `Thứ Hai, 14/12`, không dùng `confirm()`; lưu `cancelled_at`, trả 409, không xóa phòng có lịch sử.
