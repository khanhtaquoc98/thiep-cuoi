/* ============================================================
   MỌI THÔNG TIN CỦA THIỆP NẰM Ở ĐÂY.
   Để trống ""  -> thiệp hiện ô "Cần điền: ..." để không bị sót.
   ============================================================ */
window.THIEP = {
  chuRe: "Khánh",
  coDau: "Linh",
  // Tên đầy đủ, hiện ở bìa, thư mời, phần cô dâu chú rể và lời cảm ơn
  tenDayDu: { chuRe: "Quốc Khánh", coDau: "Hoài Linh" },
  ngayCuoi: "2027-06-20", // năm-tháng-ngày

  // Tên cha mẹ, ví dụ "Ông Nguyễn Văn A"
  nhaTrai: { cha: "Ông Phêrô Tạ Quang Điện", me: "Bà Maria Nguyễn Thị Âm" },
  nhaGai: { cha: "Ông Đặng Văn Dương", me: "Bà Maria Nguyễn Thị Vân" },

  // Ảnh chân dung và một câu giới thiệu ngắn về mỗi người (để trống thì không hiện)
  chanDung: {
    chuRe: { anh: "images/chu-re.jpg", gioiThieu: "" },
    coDau: { anh: "images/co-dau.jpg", gioiThieu: "" },
  },

  // Chuyện của hai bạn: mỗi dòng trong ngoặc kép là một đoạn văn
  chuyen: {
    tieuDe: "Từ UP 2017 về chung một nhà",
    anh: "images/dam-ngo-gan.jpg",
    chuThich: "ngày dạm ngõ",
    doan: [
      "Chúng mình gặp nhau lần đầu ở UP 2017, chiến dịch tình nguyện giữa UIT và UEL. Đi làm tình nguyện, rồi gặp được người thương.",
      "Rồi đến một buổi thưởng trà, hai nhà ngồi lại thưa chuyện trăm năm. Mười năm sau lần gặp đầu tiên, chúng mình về chung một nhà.",
    ],
  },

  // Các buổi lễ / tiệc. Không có buổi nào thì xoá cả khối { ... } đó.
  // gio: "17:30"  |  ngay: để trống nếu trùng ngày cưới, khác thì ghi "2027-06-19"
  // trenLich: chữ viết tay trong ô ngày trên tờ lịch
  // cua: tiệc của nhà nào, để vé hồi âm in đúng ngày cho khách nhà đó
  // banDo: link Google Maps, có thể để trống (thiệp tự tìm theo địa chỉ)
  suKien: [
    { ten: "Lễ cưới", trenLich: "Lễ tại nhà thờ", ngay: "2027-06-18", gio: "17:00", noi: "Giáo xứ Phước Vĩnh", diaChi: "Phú Giáo, TP. Hồ Chí Minh", banDo: "" },
    { ten: "Tiệc cưới nhà gái", trenLich: "Tiệc nhà gái", cua: "Nhà gái", ngay: "2027-06-19", gio: "11:00", noi: "Nhà hàng Thanh Lễ", diaChi: "Phú Giáo, TP. Hồ Chí Minh", banDo: "" },
    { ten: "Tiệc cưới nhà trai", trenLich: "Tiệc nhà trai", cua: "Nhà trai", ngay: "2027-06-20", gio: "11:00", noi: "Nhà hàng Bỏ Ngỏ", diaChi: "TP. Hồ Chí Minh", banDo: "" },
  ],

  // Lịch trình trong ngày: tên các mục là gợi ý, sửa / thêm / xoá tuỳ ý.
  // anh: ảnh minh hoạ cho từng mục
  lichTrinh: [
    { gio: "", viec: "Đón khách", moTa: "Ghi hình cùng cô dâu chú rể", anh: "" },
    { gio: "", viec: "Làm lễ", moTa: "Khoảnh khắc trao nhẫn", anh: "" },
    { gio: "", viec: "Khai tiệc", moTa: "Cùng nâng ly chúc mừng", anh: "" },
    { gio: "", viec: "Chụp ảnh chung", moTa: "Giữ lại một tấm thật vui", anh: "" },
  ],

  // Ảnh: chép file vào thư mục images rồi ghi "images/ten-file.jpg"
  anhChinh: "images/hai-dua.jpg",
  album: [
    { anh: "", chuThich: "" },
    { anh: "", chuThich: "" },
    { anh: "", chuThich: "" },
    { anh: "", chuThich: "" },
    { anh: "", chuThich: "" },
    { anh: "", chuThich: "" },
  ],

  anhTroChoi: "",   // ảnh cho trò ghép ảnh và pha màu, để trống thì dùng ảnh chính
  anhBiMat: "",     // ảnh khách mở được khi gom đủ 6 tem

  // Gợi ý màu trang phục cho khách. Không cần thì để: trangPhuc: []
  trangPhuc: [
    { ten: "Đỏ rượu", mau: "#6b1226" },
    { ten: "Kem", mau: "#e9dcbb" },
    { ten: "Vàng nhạt", mau: "#c9ab6b" },
    { ten: "Xanh rêu", mau: "#6d7f4e" },
    { ten: "Hồng phấn", mau: "#d9a49b" },
  ],

  // Lời chúc muốn dán lên thiệp, ví dụ: { chu: "Chúc hai em hạnh phúc!", ten: "Chị Thảo" }
  loiChuc: [],

  // Phần mừng cưới (hộp lì xì): đổi thành true nếu muốn hiện
  hienMungCuoi: false,

  // Mừng cưới. qr: ảnh mã QR lưu từ app ngân hàng, ví dụ "images/qr-khanh.png"
  mungCuoi: [
    { cua: "Khánh", nganHang: "", soTaiKhoan: "", chuTaiKhoan: "", qr: "" },
    { cua: "Linh", nganHang: "", soTaiKhoan: "", chuTaiKhoan: "", qr: "" },
  ],

  // Link nhận xác nhận tham dự (cách tạo: xem README.md).
  // Để trống thì thiệp báo rõ là CHƯA gửi được.
  noiNhanXacNhan: "https://script.google.com/macros/s/AKfycbxVBKqlI7p-jM2Yco3fUOBm7-BBf8Vl4ODpt17SPwWY3XYRzC7iiwESGTBhmx-Kz6L-Sw/exec",
  hanXacNhan: "", // ví dụ "10.06.2027"

  nhac: "images/nhac.mp3", // để trống thì không có đĩa nhạc
};
