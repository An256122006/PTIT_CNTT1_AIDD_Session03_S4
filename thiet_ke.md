# Thiết kế bài S03-S4: Bảng tính tự kiểm báo cáo

## 1. Quy ước dạng dòng đã chọn

- **Tiền xử lý chuỗi đầu vào**:
  - Loại bỏ ký tự BOM (`\uFEFF`) ở đầu chuỗi (nếu có) trước khi tách dòng, để các tệp xuất UTF-8 có BOM vẫn đọc đúng ngay từ dòng đầu tiên.
  - Tách dòng theo `\r\n|\n|\r` để hoạt động đồng nhất trên cả CRLF (Windows) và LF (Linux/macOS/Git Bash).
- **Ba dòng bắt buộc**: `'Tổng số việc'`, `'Đã xong'`, `'Quá hạn'`.
- **Cấu trúc dòng chỉ số**: `<Tên khóa>: <Giá trị>`
  - Dòng được tách tại dấu hai chấm (`:`) **đầu tiên**.
  - Phần tên khóa được `.trim()` để chấp nhận khoảng trắng thừa quanh dấu `:`, đồng thời **không nhận nhầm** các dòng con bắt đầu bằng ký tự danh sách (ví dụ `- Tổng số việc: 99` có khóa là `'- Tổng số việc'`).
  - Mọi dòng không có dấu `:` hoặc có tên khóa nằm ngoài 3 khóa bắt buộc đều được bỏ qua, giúp báo cáo thoải mái thêm dòng hoặc thêm phần mới ở bất kỳ vị trí nào.
  - Phần giá trị sau dấu `:` đầu tiên được `.trim()` và phải khớp nghiêm ngặt `/^\d+$/` (chỉ gồm các chữ số `0-9`, đồng thời thỏa `Number.isSafeInteger`).

## 2. Các lỗi bắt và lý do

| Nhóm lỗi | Cách phát hiện | Lý do cần bắt |
|---|---|---|
| **Thiếu dòng bắt buộc** | Đếm số lần xuất hiện của từng khóa trong 3 khóa bắt buộc; nếu bằng `0` thì thêm `"Thiếu dòng '<tên>'"` | Khi agent đổi tên tiêu đề (ví dụ đổi `Quá hạn` thành `Số việc trễ`) hoặc cắt nhầm dòng, bảng tính phải biết ngay chính xác dòng nào bị thiếu thay vì dùng `undefined`/`0`. |
| **Giá trị không phải số nguyên không âm** | Kiểm tra giá trị sau khi `.trim()` bằng `/^\d+$/` và `Number.isSafeInteger`; bắt được `'4 việc'`, để trống, `'4.5'`, `'-1'`, `'4: 5'` | Tránh bẫy của `parseInt('4 việc')` (trả về `4` dù sai dạng) hoặc `Number('')` (trả về `0` dù bị bỏ trống), vốn là nguyên nhân khiến bảng tính sai ngầm ở Lesson 02. |
| **Một dòng xuất hiện nhiều hơn một lần** | Nếu số lần xuất hiện của một khóa bắt buộc đạt `2`, thêm `"Dòng '<tên>' xuất hiện nhiều hơn một lần"` | Tránh tình trạng dòng xuất hiện sau âm thầm ghi đè dòng trước khi báo cáo bị lặp hoặc có mục trùng tên. |
| **Đầu vào không phải chuỗi** | Kiểm tra `typeof text !== 'string'` ở đầu `readReport(text)` | Trả về cấu trúc `{ ok: false, values: null, errors: [...] }` an toàn thay vì ném ngoại lệ làm dừng quy trình kiểm tra. |
| **Mã thoát CLI khác `0` khi lỗi** | Khi chạy trực tiếp (`require.main === module`), đọc `stdin`, in JSON `{ ok, values, errors }` ra `stdout`; nếu `!ok`, in thêm lỗi ra `stderr` và đặt `process.exitCode = 1` | Giúp pipeline `node src/app.js 2026-12-11 | node doc_bao_cao.js` vừa in rõ kết quả kiểm tra, vừa dừng bước nạp bảng tính tiếp theo bằng mã thoát khác `0`. |

## 3. Các tình huống tự thử và kết quả thật

Tất cả các tình huống dưới đây được chạy trực tiếp bằng Node trên đầu ra thật của `todo-app` (`ban_ha/src/app.js 2026-12-11`) và `S03-S4/doc_bao_cao.js`:

| STT | Tình huống thử | Đầu vào / Lệnh chạy | Kết quả thật quan sát được |
|---|---|---|---|
| 1 | Báo cáo tuần thật ngày `11/12/2026` qua CLI pipe | `node src/app.js 2026-12-11 \| node ..\..\..\S03-S4\doc_bao_cao.js` | `ok: true`, `values: { "Tổng số việc": 7, "Đã xong": 1, "Quá hạn": 4 }`, `errors: []`, `EXIT: 0` |
| 2 | Báo cáo cá nhân qua CLI pipe (thiếu 2 dòng tổng hợp) | `node src/app.js 2026-12-11 Nam \| node ..\..\..\S03-S4\doc_bao_cao.js` | `ok: false`, `values: null`, `errors: ["Thiếu dòng 'Tổng số việc'", "Thiếu dòng 'Đã xong'"]`, `EXIT: 1` |
| 3 | Giá trị kèm chữ như sự cố Lesson 02 (`Quá hạn: 4 việc`) | Thay `Quá hạn: 4` → `Quá hạn: 4 việc` rồi gọi `readReport(...)` | `{"ok":false,"values":null,"errors":["Dòng 'Quá hạn' có giá trị không hợp lệ: '4 việc' (cần số nguyên không âm)"]}` |
| 4 | Giá trị để trống (`Đã xong:   `) | Thay `Đã xong: 1` → `Đã xong:   ` rồi gọi `readReport(...)` | `{"ok":false,"values":null,"errors":["Dòng 'Đã xong' có giá trị không hợp lệ: (để trống) (cần số nguyên không âm)"]}` |
| 5 | Giá trị là số thập phân (`Quá hạn: 4.5`) | Thay `Quá hạn: 4` → `Quá hạn: 4.5` rồi gọi `readReport(...)` | `{"ok":false,"values":null,"errors":["Dòng 'Quá hạn' có giá trị không hợp lệ: '4.5' (cần số nguyên không âm)"]}` |
| 6 | Giá trị là số âm (`Quá hạn: -1`) | Thay `Quá hạn: 4` → `Quá hạn: -1` rồi gọi `readReport(...)` | `{"ok":false,"values":null,"errors":["Dòng 'Quá hạn' có giá trị không hợp lệ: '-1' (cần số nguyên không âm)"]}` |
| 7 | Thiếu một trong ba dòng bắt buộc (`Đã xong`) | Xóa dòng `Đã xong: 1` rồi gọi `readReport(...)` | `{"ok":false,"values":null,"errors":["Thiếu dòng 'Đã xong'"]}` |
| 8 | Một dòng xuất hiện hai lần (`Quá hạn`) | Nối thêm `\nQuá hạn: 5` vào cuối báo cáo rồi gọi `readReport(...)` | `{"ok":false,"values":null,"errors":["Dòng 'Quá hạn' xuất hiện nhiều hơn một lần"]}` |
| 9 | Báo cáo có thêm phần mới (`- Tổng số việc: 99`, `Ghi chú: OK`), xuống dòng `\r\n`, và có BOM `\uFEFF` ở đầu | Tiền tố `\uFEFF`, thêm mục mới và chuyển toàn bộ `\n` thành `\r\n` | `{"ok":true,"values":{"Tổng số việc":7,"Đã xong":1,"Quá hạn":4},"errors":[]}` |
