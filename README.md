# Thiệp cưới Khánh & Linh

Trang tĩnh, không cần cài đặt. Mở `index.html` là xem được.

- **Sửa thông tin:** chỉ cần sửa `config.js`. Mục nào còn trống sẽ hiện ô vàng "Cần điền".
- **Ảnh:** chép vào `images/`, nên thu nhỏ về cạnh dài khoảng 1600px, rồi ghi đường dẫn vào `config.js`.
- **Gửi riêng từng khách:** thêm `?khach=Tên` vào cuối link, ví dụ `index.html?khach=Anh Huy`.

## Nhận xác nhận tham dự vào Google Sheet

1. Mở Google Sheet của bạn, vào Tiện ích mở rộng > Apps Script, dán toàn bộ nội dung file `nhan-hoi-am.gs`. Hồi âm được ghi vào tab "Hồi âm", không đụng các tab khác.

2. Triển khai > Ứng dụng web, chọn thực thi bằng tài khoản của bạn và cho phép "Bất kỳ ai" truy cập.
3. Dán link nhận được (kết thúc bằng `/exec`) vào `noiNhanXacNhan` trong `config.js`, rồi gửi thử một lần và kiểm tra Sheet.

## Trước khi đăng lên mạng

- Tìm trên thiệp xem còn ô vàng nào không.
- Ai có link đều xem được số tài khoản và địa chỉ. Trang đã đặt `noindex` để không hiện trên Google.

## Sổ lưu bút

Thiệp tự lấy lời chúc từ tab "Hồi âm" (chỉ tên và lời chúc). Muốn ẩn một lời chúc, gõ `x` vào cột "Ẩn khỏi thiệp" của dòng đó. Sửa `nhan-hoi-am.gs` xong phải dán lại vào Apps Script rồi vào Triển khai > Quản lý các tuỳ chọn triển khai > sửa > Phiên bản mới, để giữ nguyên link.

Xem thử với lời chúc mẫu: thêm `?thu=1` vào cuối link thiệp.
