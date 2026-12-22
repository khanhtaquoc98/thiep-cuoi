/** @OnlyCurrentDoc */ // chỉ xin quyền trên đúng file Sheet này
// Dán toàn bộ vào Google Sheet > Tiện ích mở rộng > Apps Script.
// Hồi âm và lời chúc được ghi vào tab "Hồi âm", tab này tự tạo ở lần gửi đầu tiên.
function doPost(e) {
  const COT = ["Thời gian", "Mã", "Tên", "Tham dự", "Khách của", "Người lớn", "Số bé", "Quan hệ", "Cần chuẩn bị", "Lời chúc", "Ẩn khỏi thiệp"];
  const p = (e && e.parameter) || {};
  const tra = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  if (!String(p.ten || "").trim()) return tra({ ok: false });
  // Dấu ' ở đầu để nội dung khách nhập không bị hiểu thành công thức
  const chu = (s) => "'" + String(s || "").slice(0, 500);
  const so = (s) => Math.min(20, Math.max(0, parseInt(s, 10) || 0));
  const ma = /^[GT]\d{1,4}$/.test(p.ma || "") ? p.ma : ""; // mã khách ở tab "Thiệp Online"
  const khoa = LockService.getScriptLock();
  khoa.waitLock(20000); // nhiều khách gửi cùng lúc vẫn ghi lần lượt
  try {
    const f = SpreadsheetApp.getActive();
    let s = f.getSheetByName("Hồi âm");
    if (!s) {
      s = f.insertSheet("Hồi âm", f.getSheets().length);
      s.appendRow(COT);
      s.setFrozenRows(1);
      s.getRange(1, 1, 1, COT.length).setFontWeight("bold").setBackground("#b6d7a8");
    }
    s.appendRow([new Date(), ma, chu(p.ten), chu(p.thamDu), chu(p.khachCua), so(p.soNguoi), so(p.treEm), chu(p.quanHe), chu(p.yeuCau), chu(p.loiNhan)]);
  } finally { khoa.releaseLock(); }
  return tra({ ok: true });
}

// Trả về lời chúc để dán lên thiệp. Chỉ gồm tên và lời chúc, không có số người hay thông tin khác.
// Muốn ẩn một lời chúc: gõ x vào cột "Ẩn khỏi thiệp" của dòng đó.
function doGet() {
  const s = SpreadsheetApp.getActive().getSheetByName("Hồi âm");
  const n = s ? s.getLastRow() - 1 : 0;
  const da = {}, ds = [];
  if (n > 0) {
    s.getRange(2, 1, n, 11).getDisplayValues().reverse().forEach((d) => {
      const ten = d[2].trim(), chu = d[9].trim(), khoa = ten + "|" + chu;
      if (!ten || !chu || d[10].trim() || da[khoa] || ds.length >= 200) return;
      da[khoa] = 1; ds.push({ ten: ten, chu: chu });
    });
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true, loiChuc: ds })).setMimeType(ContentService.MimeType.JSON);
}
