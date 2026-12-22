# Thiệp cưới Khánh & Linh

Trang tĩnh, không cần cài đặt. Mở `index.html` là xem được.

- **Sửa thông tin:** chỉ cần sửa `config.js`. Mục nào còn trống sẽ hiện ô vàng "Cần điền".
- **Ảnh:** chép vào `images/`, nên thu nhỏ về cạnh dài khoảng 1600px, rồi ghi đường dẫn vào `config.js`.
- **Gửi riêng từng khách:** thêm `?khach=Tên` vào cuối link, ví dụ `index.html?khach=Anh Huy`.

## Nhận xác nhận tham dự vào Google Sheet

1. Tạo một Google Sheet mới, vào Tiện ích mở rộng > Apps Script, dán đoạn này:

```js
function doPost(e) {
  const p = e.parameter;
  // Thêm dấu ' để nội dung khách nhập không bị hiểu thành công thức
  const chu = (s) => "'" + String(s || "").slice(0, 500);
  SpreadsheetApp.getActive().getSheets()[0].appendRow(
    [new Date(), chu(p.ten), chu(p.thamDu), chu(p.khachCua), chu(p.soNguoi), chu(p.treEm), chu(p.quanHe), chu(p.yeuCau), chu(p.loiNhan)]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

   Các cột lần lượt là: thời gian, tên, có đến không, khách của ai, số người lớn, số bé (tính riêng), quan hệ, cần chuẩn bị, lời nhắn.

2. Triển khai > Ứng dụng web, chọn thực thi bằng tài khoản của bạn và cho phép "Bất kỳ ai" truy cập.
3. Dán link nhận được (kết thúc bằng `/exec`) vào `noiNhanXacNhan` trong `config.js`, rồi gửi thử một lần và kiểm tra Sheet.

## Trước khi đăng lên mạng

- Tìm trên thiệp xem còn ô vàng nào không.
- Ai có link đều xem được số tài khoản và địa chỉ. Trang đã đặt `noindex` để không hiện trên Google.
